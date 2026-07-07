const cron = require('node-cron');
const disasterService = require('./disaster.service');
const logger = require('../../config/logger');

function GetEarthquakesCron() {
  cron.schedule('*/1 * * * *', async() => {
    try {
        const dataGempa = await disasterService.getLatestEarthquakes();
    }catch (error){
        logger.error(`🚨 [BMKG SYNC ERROR]: Gagal sinkronisasi data. Alasan: ${error.message}`);
    }
  }, {
      scheduled: true,
      timezone: "Asia/Jakarta" // PENTING: Atur zona waktu agar sesuai dengan waktu lokalmu!
  });
}

module.exports = {GetEarthquakesCron};
