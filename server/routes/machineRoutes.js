const express = require('express');
const router = express.Router();
const machineController = require('../controllers/machineController');

// GET /api/machine - Get current configuration
router.get('/', machineController.getConfig);

// POST /api/machine/save - Save/update configuration
router.post('/save', machineController.saveConfig);

// POST /api/machine/reset - Reset configuration
router.post('/reset', machineController.resetConfig);

module.exports = router;
