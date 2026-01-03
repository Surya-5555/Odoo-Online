const express = require('express');
const {
  getAdminStats,
  getPopularCities,
  getPopularActivities,
  getUserTrends,
  getUsers,
} = require('../controllers/adminController');
const auth = require('../middlewares/auth');
const adminAuth = require('../middlewares/adminAuth');

const router = express.Router();

router.use(auth);
router.use(adminAuth);

router.get('/stats', getAdminStats);
router.get('/popular-cities', getPopularCities);
router.get('/popular-activities', getPopularActivities);
router.get('/user-trends', getUserTrends);
router.get('/users', getUsers);

module.exports = router;

