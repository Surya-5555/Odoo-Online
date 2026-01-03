const express = require('express');
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const tripRoutes = require('./tripRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/trips', tripRoutes);

module.exports = router;