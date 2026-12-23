require('dotenv').config({ path: require('path').join(__dirname, '.env'), override: true });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const winston = require('winston');
const authRoutes = require('./routes/authRoutes');
const roleRoutes = require('./routes/roleRoutes');
const notRoutes = require('./routes/notificationRoutes');
const teamRoutes = require('./routes/teamRoutes');
const { sequelize, testConnection } = require('./config/database');
const { publishEvent } = require('./utils/eventPublisher');
const initializeSystem = require('./models/initializeSystem');
const addLoginLockoutColumns = require('./migrations/20261218-add-login-lockout-columns');
// Initialize logger
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/auth-service.log' })
  ]
});

const app = express();

// Middleware
app.use(helmet());
const allowedOrigins = new Set(
  (process.env.CORS_ORIGIN || 'https://leeds.aeroassist.in,https://test-leeds.aeroassist.in,http://localhost:4200')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error(`Origin not allowed by CORS: ${origin}`));
  },
  credentials: true,
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With']
};
app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Request logging middleware
app.use((req, res, next) => {
  logger.info({
    method: req.method,
    url: req.url,
    ip: req.ip,
    userAgent: req.get('user-agent')
  });
  next();
});

// Routes
app.use('/', authRoutes);
app.use('/role', roleRoutes);
app.use('/notification', notRoutes);
app.use('/team', teamRoutes);

// Health check endpoint
app.get('/health', async (req, res) => {
  const dbStatus = await testConnection();
  
  res.json({
    service: 'auth-service',
    status: 'running',
    timestamp: new Date().toISOString(),
    database: dbStatus ? 'connected' : 'disconnected',
    version: process.env.npm_package_version || '1.0.0'
  });
});

// 404 handler (New Express 5 style)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  logger.error({
    error: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method
  });

  res.status(err.status || 500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
const PORT = process.env.PORT || 3001;

async function startServer() {
  try {
    app.listen(PORT, () => {
      logger.info(`Auth Service running on port ${PORT}`);
      logger.info(`Environment: ${process.env.NODE_ENV}`);
      logger.info(`Database: ${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`);
    });

    // Test database connection
    const dbConnected = await testConnection();
    if (!dbConnected) {
      logger.warn('Database connection failed. Server is running, but database operations will fail until PostgreSQL is running.');
    } else {
      await addLoginLockoutColumns.up(sequelize);
      // Sync database models (alter: true automatically adds missing columns like personalEmail)
      await sequelize.sync({ alter: true });
      try {
        await initializeSystem();
      } catch (initErr) {
        logger.warn('Initial system seed warning:', initErr.message);
      }
      logger.info('Database models synchronized');
    }

    // Connect to RabbitMQ
    await publishEvent('SERVICE_STARTED', { service: 'auth-service' });

  } catch (error) {
    logger.error('Error during startup:', error);
  }
}

// Handle graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM received. Shutting down gracefully...');
  
  try {
    await sequelize.close();
    logger.info('Database connection closed');
    process.exit(0);
  } catch (error) {
    logger.error('Error during shutdown:', error);
    process.exit(1);
  }
});

process.on('SIGINT', async () => {
  logger.info('SIGINT received. Shutting down...');
  process.exit(0);
});

startServer();
