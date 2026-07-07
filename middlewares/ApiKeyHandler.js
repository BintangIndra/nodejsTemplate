const AppError = require('../errors/AppError');
const crypto = require('crypto');
const pool = require('../config/db'); // Manggil repo/db

async function validateClientApiKey(req, res, next) {
  const clientKeyMentah = req.headers['x-api-key'];
  if (!clientKeyMentah) return next(new AppError("API Key missing", 401));

  // 1. ENCRYPT / HASH kunci mentah yang dikirim client menggunakan SHA-256
  const keySudahDihash = crypto.createHash('sha256').update(clientKeyMentah).digest('hex');

  // 2. Cari di database MySQL, apakah ada hash yang cocok?
  const [rows] = await pool.query("SELECT * FROM mitrawilayah WHERE api_key_hash = ?", [keySudahDihash]);

  if (rows.length === 0) {
    return next(new AppError("API Key tidak valid!", 403));
  }

  // 3. Kalau cocok, simpan data perusahaan mitra ke objek 'req'
  req.mitra = rows[0]; 
  next();
}

function validateApiKey(req, res, next) {
  // 1. Ambil API Key dari Header Request (Standar industri pakai header 'x-api-key')
  const clientApiKey = req.headers['x-api-key'];

  // 2. Ambil API Key resmi milik kita yang disimpan di .env
  const masterApiKey = process.env.MASTER_API_KEY;

  // 3. Jika client lupa ngirim API Key
  if (!clientApiKey) {
    return next(new AppError("Akses Ditolak: API Key tidak ditemukan di header!", 401));
  }

  // 4. Jika API Key yang dikirim salah / tidak cocok
  if (clientApiKey !== masterApiKey) {
    return next(new AppError("Akses Ditolak: API Key tidak valid!", 403)); // 403 Forbidden
  }

  // Jika lolos, silakan lanjut ke Controller!
  next();
}

module.exports = validateApiKey;