// components/disaster/disaster.routes.js
const express = require('express');
const disasterController = require('./disaster.controller');

const router = express.Router();

// Jalur untuk menarik data gempa bumi terbaru (Menggunakan strategi caching BMKG)
router.get('/earthquakes', disasterController.handleGetEarthquakes);
router.post('/earthquakes', (req, res, next) => disasterController.handleSearchEarthquakes(req, res, next));

module.exports = router;