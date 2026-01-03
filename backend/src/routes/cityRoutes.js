const express = require('express');
const {
  searchCities,
  getCityActivities,
  getSuggestions,
} = require('../controllers/cityController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.get('/search', auth, searchCities);
router.get('/activities', auth, getCityActivities);
router.get('/suggestions', auth, getSuggestions);

module.exports = router;

