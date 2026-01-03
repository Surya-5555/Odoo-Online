const express = require('express');
const {
  getUserTrips,
  getTrip,
  getPublicTrip,
  createTrip,
  updateTrip,
  updateTripStops,
  copyTrip,
  deleteTrip,
  getDashboardStats,
  getRecommendedCities,
} = require('../controllers/tripController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.get('/dashboard/stats', auth, getDashboardStats);
router.get('/dashboard/recommended-cities', auth, getRecommendedCities);

router.get('/public/:tripId', getPublicTrip);
router.get('/', auth, getUserTrips);
router.get('/:tripId', auth, getTrip);
router.post('/', auth, createTrip);
router.post('/:tripId/copy', auth, copyTrip);
router.put('/:tripId', auth, updateTrip);
router.put('/:tripId/stops', auth, updateTripStops);
router.delete('/:tripId', auth, deleteTrip);

module.exports = router;

