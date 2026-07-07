const Earthquakes = require('../components/disaster/disaster.cron');
const logger = require('../config/logger');

function startAllAppCrons() {
  logger.info('⏰ Menjalankan proses cron...');
  
  Earthquakes.GetEarthquakesCron();
}

// 3. Ekspor fungsi utama ini
module.exports = startAllAppCrons;