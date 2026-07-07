const logger = require('../config/logger');

// middlewares/errorHandler.js
function errorHandler(err, req, res, next) {
  err.statusCode = err.statusCode || 500;

  // 1. Log error untuk internal tim developer melihat di terminal/file log
  logger.error(err.message, { stack: err.stack });

  // 2. Jika error operasional (sengaja kita batasi di aplikasi)
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: 'Fail',
      message: err.message,
    });
  }

  // 3. Jika error programmer / error tidak dikenal (Fatal Bug / DB Die)
  return res.status(500).json({
    status: 'Error',
    message: 'Terjadi kesalahan sistem yang sangat fatal!',
  });
}

module.exports = errorHandler;