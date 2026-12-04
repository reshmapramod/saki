const { testConnection } = require('../config/db');
const env = require('../config/env');
const { sendSuccess } = require('../utils/apiResponse');

/**
 * Returns API and MySQL database readiness status.
 */
async function getHealth(_req, res, next) {
  try {
    const dbStatus = await testConnection();
    return sendSuccess(res, {
      statusCode: 200,
      message: 'SAKI SUPERMARKET API is running',
      data: {
        service: 'saki-supermarket-api',
        environment: env.nodeEnv,
        timestamp: new Date().toISOString(),
        database: dbStatus.connected ? 'connected' : 'disconnected',
        ...(dbStatus.error ? { databaseNote: dbStatus.error } : {}),
      },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getHealth,
};
