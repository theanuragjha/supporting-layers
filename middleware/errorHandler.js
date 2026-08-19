/**
 * Central error handler — supporting layers.
 */

const AppError = require('./../utils/AppError');
const config = require('./../config');

module.exports = function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;

  if (err instanceof AppError && err.isOperational) {
    return res.status(status).json({
      error: err.message,
    });
  }

  console.error(err);

  return res.status(500).json({
    error: 'Internal Server Error',
  });
};