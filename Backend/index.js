require('dotenv').config();
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
const { initScheduler } = require('./scheduler/backupTask');

const app = express();

// CORS must return the requesting origin when credentials are enabled.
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

const AUTH_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:3001';
const INVOICE_URL = process.env.INVOICE_SERVICE_URL || 'http://localhost:3002';
const FILE_URL = process.env.FILE_SERVICE_URL || 'http://localhost:3003';
const SUPPLIER_URL = process.env.SUPPLIER_SERVICE_URL || 'http://localhost:3004';
app.use((req, res, next) => {
  next();
});
app.use('/api/auth', createProxyMiddleware({ target: AUTH_URL,  changeOrigin: true,
    pathRewrite: {
      '^/api/auth': ''   
    }, timeout: 30000, proxyTimeout: 30000
  })
);
app.use('/api/supplier', createProxyMiddleware({ target: SUPPLIER_URL,  changeOrigin: true,
    pathRewrite: {
      '^/api/supplier': ''   // 🔥 REQUIRED
    }, timeout: 30000, proxyTimeout: 30000
  })
);
app.use('/api/payments', createProxyMiddleware({ target: INVOICE_URL,  changeOrigin: true,
    pathRewrite: {
      '^/api/payments': ''   // 🔥 REQUIRED
    }, timeout: 30000, proxyTimeout: 30000
  })
);
app.use('/api/file', createProxyMiddleware({ target: FILE_URL,  changeOrigin: true,
    pathRewrite: {
      '^/api/file': ''   // 🔥 REQUIRED
    }, timeout: 30000, proxyTimeout: 30000
  })
);

/**
 * ✅ Body parsing ONLY for non-proxied routes
 */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Health & test routes
 */
app.get('/health', (req, res) => {
  res.json({ status: 'API Gateway is running' });
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'API Gateway is working!' });
});

const PORT = process.env.PORT || 3000;
initScheduler();
app.listen(PORT, () => {
  console.log(`🚀 API Gateway running at http://localhost:${PORT}`);
});
