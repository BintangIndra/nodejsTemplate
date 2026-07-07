// config/database.js
const { Sequelize } = require('sequelize');
require('dotenv').config(); // Load data .env di baris paling atas

// 1. Ambil data konfigurasi dari variabel .env
const dbName = process.env.DB_NAME;
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || null;
const dbHost = process.env.DB_HOST || '127.0.0.1';

// 2. Buat instance koneksi database baru
const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
  host: dbHost,
  dialect: 'mysql', // Kita kunci di MySQL sesuai setup database-mu
  logging: false, // Log SQL hanya aktif saat koding di laptop
  
  // Konfigurasi tambahan pool agar koneksi tidak gampang putus/timeout
  pool: {
    max: 5,       // Maksimal 5 koneksi dibuka bersamaan
    min: 0,       // Minimal 0 jika tidak ada request aktif
    acquire: 30000, // Maksimal waktu tunggu koneksi baru (30 detik)
    idle: 10000     // Koneksi otomatis mati jika nganggur selama 10 detik
  },
  
  // Mengatur agar format timezone database sesuai waktu komputer lokal
  timezone: '+07:00' 
});

// 3. Tes koneksi ke MySQL saat server pertama kali dinyalakan
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ [DATABASE]: Koneksi ke MySQL berhasil diamankan');
  } catch (error) {
    console.error('🚨 [DATABASE]: Gagal ketuk pintu MySQL. Alasan:', error.message);
  }
}

// Langsung jalankan fungsi tes koneksi
testConnection();

// 4. Ekspor instance sequelize mentah agar bisa langsung dipanggil `.query()` oleh Repository
module.exports = sequelize;