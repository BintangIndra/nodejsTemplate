// errors/AppError.js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // Menandakan ini error buatan kita (Operational)

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;