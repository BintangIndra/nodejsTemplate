  // app.js
  const express = require('express');
  const errorHandler = require('./middlewares/errorHandler');
  const AppError = require('./errors/AppError');
  const helmet = require('helmet');
  const rateLimit = require('express-rate-limit');
  const disasterRouter = require('./components/disaster/disaster.routes');
  const cron = require('./cron/cron');

  

  const app = express();
  app.use(helmet());

  cron();
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 menit
    max: 100, // Batas maksimal 100 request per IP
    message: {
      status: 'Fail',
      message: 'Terlalu banyak request dari komputer ini, silakan coba lagi nanti.'
    }
  });

  app.use('/api/', limiter);
  app.use(express.json());
  
  
  app.use('/api/v1/disasters', disasterRouter);
  
  
  

  app.use((req, res, next) => {
  const AppError = require('./errors/AppError');
    next(new AppError(`Rute ${req.originalUrl} tidak ditemukan di server ini!`, 404));
  });
  app.use(errorHandler);

  module.exports = app;