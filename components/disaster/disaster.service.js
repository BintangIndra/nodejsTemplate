// components/disaster/disaster.service.js
const axios = require('axios');
const disasterRepo = require('./disaster.repository');
const logger = require('../../config/logger');
const AppError = require('../../errors/AppError');

async function getLatestEarthquakes() {
  const urlBMKG = 'https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.json';

  try {
    logger.info('🌐 [BMKG SYNC]: Menembak API BMKG untuk sinkronisasi data gempa...');
    
    // Tembak API BMKG dengan batas waktu (timeout) 5 detik
    const response = await axios.get(urlBMKG, { timeout: 5000 });
    const gempaList = response.data?.Infogempa?.gempa || [];

    // Format struktur data dari BMKG agar pas dengan kolom database kita
    const formattedData = gempaList.map(item => {
      // Bikin fingerprint unik untuk event_id (contoh: "05Jul2026-14:20:10")
      const cleanJam = item.Jam.replace(/\s+/g, '');
      const eventId = `${item.Tanggal.replace(/\s+/g, '')}-${cleanJam}`;

      return {
        eventId,
        tanggal: item.Tanggal,
        jam: item.Jam,
        magnitude: parseFloat(item.Magnitude),
        koordinat: item.Coordinates,
        kedalaman: item.Kedalaman,
        wilayah: item.Wilayah,
        potensi: item.Potensi
      };
    });

    // Amankan data hasil tembakan API tadi ke database MySQL via Repository
    await disasterRepo.saveBulkEarthquakes(formattedData);
    logger.info(`💾 [BMKG SYNC SUCCESS]: ${formattedData.length} data gempa berhasil diproses.`);

    // Terakhir, ambil data terbaru dari database lokal untuk dikembalikan ke user
    const finalData = await disasterRepo.getSavedEarthquakes();
    return finalData;

  } catch (error) {
    logger.error(`🚨 [BMKG SYNC ERROR]: Gagal sinkronisasi data. Alasan: ${error.message}`);
    
    // STRATEGI PENYELAMAT: Jika API BMKG mati/lemot, jangan biarkan aplikasi kita ikut crash.
    // Kita ambil saja data gempa terakhir yang sempat tersimpan di MySQL lokal kita!
    const fallbackData = await disasterRepo.getSavedEarthquakes();
    
    if (fallbackData.length > 0) {
      logger.warn('⚠️ [FALLBACK MODE]: Menggunakan data cache lokal terakhir karena server BMKG gagal dihubungi.');
      return fallbackData;
    }

    // Jika database lokal beneran masih kosong melompong dan BMKG mati, barulah lempar ke Pintu Darurat
    throw new AppError('Gagal terhubung ke server BMKG dan tidak ada data lokal yang tersedia.', 502);
  }
}

async function searchEarthquakes(magnitudo,lokasi) {
  try {
    const finalData = await disasterRepo.searchEarthquakesByMagnitudoLokasi(magnitudo,lokasi);
    return finalData;
  } catch (error) {
    logger.error(`🚨 [BMKG SYNC ERROR]: Gagal sinkronisasi data. Alasan: ${error.message}`);
    throw new AppError('Gagal mendapatkan data lokal yang tersedia.', 502);
  }
}


module.exports = { getLatestEarthquakes,searchEarthquakes };