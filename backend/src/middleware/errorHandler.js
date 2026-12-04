const env = require('../config/env');
const { sendError } = require('../utils/apiResponse');

class AppError extends Error {
  constructor(message, statusCode = 500, errors = null) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Global Express error-handling middleware.
 */
function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const message =
    statusCode === 500 && env.nodeEnv === 'production'
      ? 'Something went wrong. Please try again later.'
      : err.message || 'Internal server error';

  if (env.nodeEnv !== 'test') {
    console.error(`[ERROR] ${req.method} ${req.originalUrl} -> ${statusCode}: ${err.message}`);
  }

  return sendError(res, {
    statusCode,
    message,
    errors: err.errors || null,
  });
}

module.exports = {
  AppError,
  errorHandler,
};
