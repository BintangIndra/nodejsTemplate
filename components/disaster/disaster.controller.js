const disasterService = require('./disaster.service');
const logger = require('../../config/logger');

async function handleGetEarthquakes(req, res, next) {
  try {
    // Panggil lapisan Service untuk mengesekusi logika bisnis/API luar
    const dataGempa = await disasterService.getLatestEarthquakes();
    
    return res.status(200).json({
      status: 'Success',
      total_data: dataGempa.length,
      data: dataGempa 
    });
  } catch (error) {
    // Jika ada error (misal BMKG down), oper ke pintu darurat global di app.js
    next(error); 
  }
}

async function handleSearchEarthquakes(req, res, next) {
  try {
    // Panggil lapisan Service untuk mengesekusi logika bisnis/API luar
    const { magnitudo, lokasi } = req.body;
    const dataGempa = await disasterService.searchEarthquakes(magnitudo,lokasi);

    return res.status(200).json({
      status: 'Success',
      total_data: dataGempa.length,
      data: dataGempa 
    });
  } catch (error) {
    // Jika ada error (misal BMKG down), oper ke pintu darurat global di app.js
    next(error); 
  }
}

module.exports = { handleGetEarthquakes, handleSearchEarthquakes };