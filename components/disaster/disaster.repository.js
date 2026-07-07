// components/disaster/disaster.repository.js
const { QueryTypes } = require('sequelize');
const sequelize = require('../../config/database');
const { log } = require('winston');

// Menampilkan 15 gempa bumi terakhir yang tersimpan di database lokal
async function getSavedEarthquakes() {
  const query = `
    SELECT event_id AS "eventId", tanggal, jam, magnitude,koordinat, kedalaman, wilayah, potensi, created_at AS "createdAt"
    FROM earthquakes
    ORDER BY created_at DESC
    LIMIT 15
  `;
  
  const [rows] = await sequelize.query(query, { type: QueryTypes.SELECT });
  return rows || [];
}

async function searchEarthquakesByMagnitudoLokasi(magnitudo,lokasi) {
  const query = `
    SELECT event_id AS "eventId", tanggal, jam, magnitude,koordinat, kedalaman, wilayah, potensi, created_at AS "createdAt"
    FROM earthquakes
    WHERE magnitude >= :magnitudo
    AND wilayah LIKE :lokasi
    ORDER BY created_at DESC
  `;
  
  lokasi = '%' + lokasi + '%';
  const rows = await sequelize.query(query, {
    replacements: { 
      magnitudo:magnitudo, 
      lokasi:lokasi },
    type: QueryTypes.SELECT
  });  

  return rows || [];
}

// Menyimpan data gempa baru dari BMKG secara massal (Batch Insert)
async function saveBulkEarthquakes(earthquakeRecords) {
  // Jika array kosong, jangan lakukan apa-apa
  if (!earthquakeRecords || earthquakeRecords.length === 0) return;

  // Kita pakai gaya INSERT IGNORE. Jika event_id sudah terdaftar (Unique), baris itu dilewati
  const query = `
    INSERT IGNORE INTO earthquakes (event_id, tanggal, jam, magnitude, koordinat, kedalaman, wilayah, potensi, created_at, updated_at)
    VALUES :dataFormat
  `;

  // Format ulang array objek menjadi array di dalam array [[v1,v2], [v1,v2]] sesuai kebutuhan Sequelize Raw Bulk
  const dataFormat = earthquakeRecords.map(item => [
    item.eventId,
    item.tanggal,
    item.jam,
    item.magnitude,
    item.koordinat,
    item.kedalaman,
    item.wilayah,
    item.potensi,
    new Date(),
    new Date()
  ]);

  await sequelize.query(query, {
    replacements: { dataFormat },
    type: QueryTypes.INSERT
  });
}

module.exports = { getSavedEarthquakes, saveBulkEarthquakes, searchEarthquakesByMagnitudoLokasi };