'use strict';

/**
 * Adds the account lockout state used by the authentication controllers.
 * Safe to run repeatedly, including against databases where one or both
 * columns already exist.
 */
async function up(sequelize) {
  await sequelize.query(`
    ALTER TABLE "users"
      ADD COLUMN IF NOT EXISTS "failedLoginAttempts" INTEGER NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS "lockoutUntil" TIMESTAMP WITH TIME ZONE
  `);
  await sequelize.query(`
    UPDATE "users"
      SET "failedLoginAttempts" = 0
      WHERE "failedLoginAttempts" IS NULL
  `);
  await sequelize.query(`
    ALTER TABLE "users"
      ALTER COLUMN "failedLoginAttempts" SET DEFAULT 0,
      ALTER COLUMN "failedLoginAttempts" SET NOT NULL
  `);
}

module.exports = { up };
