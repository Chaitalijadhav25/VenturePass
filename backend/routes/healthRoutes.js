const express = require('express');
const { getHealth } = require('../controllers/healthController');

const router = express.Router();

// GET /api/health is a lightweight server availability check.
router.get('/health', getHealth);

module.exports = router;
