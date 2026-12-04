const { AppError } = require('./errorHandler');

/**
 * Catches unmatched API routes and forwards a 404 AppError.
 */
function notFound(req, _res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

module.exports = notFound;
