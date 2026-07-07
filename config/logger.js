// config/logger.js
const winston = require('winston');

// 1. Tentukan format tampilan teks log kita
const formatKustom = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }), // Biar kalau error, stack trace-nya ikut kecatat
  winston.format.splat(),
  winston.format.json() // Format default berupa JSON agar gampang dibaca oleh sistem (e.g. ELK Stack)
);

// 2. Rakit mesin Winston Logger
const logger = winston.createLogger({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: formatKustom,
  defaultMeta: { service: 'backend-service' },
  transports: [
    // 📁 TUGAS 1: Semua yang levelnya 'error' otomatis ditulis ke dalam file khusus ini
    new winston.transports.File({ filename: 'logs/app-error.log', level: 'error' }),
    // 📁 TUGAS 2: Semua log (gabungan info & error) dicatat ke file ini
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});

// 3. KHUSUS SAAT KODING DI LAPTOP (Development)
// Kita ingin log-nya juga muncul di terminal dengan warna-warni biar enak dibaca mata manusia
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(), // Kasih warna (Info = Hijau, Error = Merah)
      winston.format.printf(({ timestamp, level, message, service, ...metadata }) => {
        let msg = `[${timestamp}] [${level}]: ${message}`;
        if (Object.keys(metadata).length && metadata.stack) {
          msg += `\n🚨 Stack: ${metadata.stack}`;
        }
        return msg;
      })
    ),
  }));
}

module.exports = logger;