const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { AppError } = require('./errorHandler');

function extractBearerToken(req) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return null;
  }
  return header.slice(7).trim();
}

/**
 * Protects customer-only endpoints using the customer JWT secret.
 */
function authenticateCustomer(req, _res, next) {
  const token = extractBearerToken(req);
  if (!token) {
    return next(new AppError('Authentication required. Please log in.', 401));
  }

  try {
    const decoded = jwt.verify(token, env.jwt.secret);
    if (decoded.type !== 'customer') {
      return next(new AppError('Invalid customer session.', 403));
    }
    req.user = decoded;
    return next();
  } catch {
    return next(new AppError('Session expired or invalid. Please log in again.', 401));
  }
}

/**
 * Protects admin-only endpoints using the separate admin JWT secret.
 */
function authenticateAdmin(req, _res, next) {
  const token = extractBearerToken(req);
  if (!token) {
    return next(new AppError('Admin authentication required.', 401));
  }

  try {
    const decoded = jwt.verify(token, env.jwt.adminSecret);
    if (decoded.type !== 'admin') {
      return next(new AppError('Admin access denied.', 403));
    }
    req.admin = decoded;
    return next();
  } catch {
    return next(new AppError('Admin session expired or invalid.', 401));
  }
}

module.exports = {
  authenticateCustomer,
  authenticateAdmin,
};
