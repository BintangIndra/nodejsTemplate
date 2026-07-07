const jwt = require('jsonwebtoken'); // Menggunakan library standar JWT
const AppError = require('../errors/AppError');

function protectRoute(req, res, next) {
  let token;

  // 1. Cek apakah ada token di header Authorization (Format standar: Bearer <token>)
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1]; // Ambil tokennya saja
  }

  // 2. Jika token tidak dikirim
  if (!token) {
    return next(new AppError("Kamu belum login! Silakan login terlebih dahulu untuk mendapatkan akses.", 401));
  }

  try {
    // 3. Verifikasi token menggunakan kunci rahasia kita di .env
    const payloadTerdekripsi = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Tempelkan data user hasil dekripsi ke objek 'req' Express
    // Trik Pro: Ini bikin semua Controller di bawahnya otomatis tahu siapa user yang lagi akses!
    req.user = {
      id: payloadTerdekripsi.id,
      role: payloadTerdekripsi.role
    };

    next(); // Lolos! Lanjut ke Controller bisnis
  } catch (error) {
    // 5. Jika token kedaluwarsa atau tandatangannya palsu
    return next(new AppError("Token tidak valid atau sudah kedaluwarsa! Silakan login ulang.", 401));
  }
}

module.exports = protectRoute;