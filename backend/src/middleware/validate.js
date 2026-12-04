const { validationResult } = require('express-validator');
const { AppError } = require('./errorHandler');

/**
 * Collects express-validator errors and forwards a 422 AppError.
 */
function handleValidation(req, _res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const errors = result.array().map((err) => ({
    field: err.path,
    message: err.msg,
  }));

  return next(new AppError('Please check the highlighted fields.', 422, errors));
}

module.exports = {
  handleValidation,
};
