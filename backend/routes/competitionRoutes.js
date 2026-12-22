const express = require('express');
const { getAllCompetitions } = require('../controllers/competitionController');

const router = express.Router();

// GET /api/competitions is handled by the competition controller.
router.get('/competitions', getAllCompetitions);

module.exports = router;
