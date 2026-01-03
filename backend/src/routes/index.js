const express = require('express');
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const tripRoutes = require('./tripRoutes');
const cityRoutes = require('./cityRoutes');
const adminRoutes = require('./adminRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/trips', tripRoutes);
router.use('/cities', cityRoutes);
router.use('/admin', adminRoutes);

module.exports = router;