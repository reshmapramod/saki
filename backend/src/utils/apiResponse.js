/**
 * Sends a standardized JSON success response.
 */
function sendSuccess(res, { statusCode = 200, message = 'Success', data = null, pagination = null }) {
  const payload = {
    success: true,
    message,
    data,
  };

  if (pagination) {
    payload.pagination = pagination;
  }

  return res.status(statusCode).json(payload);
}

/**
 * Sends a standardized JSON error response.
 */
function sendError(res, { statusCode = 500, message = 'Internal server error', errors = null }) {
  const payload = {
    success: false,
    message,
  };

  if (errors) {
    payload.errors = errors;
  }

  return res.status(statusCode).json(payload);
}

module.exports = {
  sendSuccess,
  sendError,
};
