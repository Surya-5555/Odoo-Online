const express = require('express');
const {
  getUserTrips,
  getTrip,
  createTrip,
  updateTrip,
  deleteTrip,
  getDashboardStats,
  getRecommendedCities,
} = require('../controllers/tripController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.get('/dashboard/stats', auth, getDashboardStats);
router.get('/dashboard/recommended-cities', auth, getRecommendedCities);

router.get('/', auth, getUserTrips);
router.get('/:tripId', auth, getTrip);
router.post('/', auth, createTrip);
router.put('/:tripId', auth, updateTrip);
router.delete('/:tripId', auth, deleteTrip);

module.exports = router;

