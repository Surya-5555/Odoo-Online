const User = require('../models/User');
const Trip = require('../models/Trip');
const City = require('../models/City');
const Activity = require('../models/Activity');
const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');

const getAdminStats = async (req, res, next) => {
  try {
    const [totalUsers, totalTrips, totalCities, totalActivities, publicTrips] = await Promise.all([
      User.countDocuments(),
      Trip.countDocuments(),
      City.countDocuments(),
      Activity.countDocuments(),
      Trip.countDocuments({ isPublic: true }),
    ]);

    res.json(
      new ApiResponse(200, {
        totalUsers,
        totalTrips,
        totalCities,
        totalActivities,
        publicTrips,
      })
    );
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const getPopularCities = async (req, res, next) => {
  try {
    const cities = await City.find()
      .sort({ popularity: -1 })
      .limit(10)
      .select('name country countryCode image costIndex popularity description');

    res.json(new ApiResponse(200, cities));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const getPopularActivities = async (req, res, next) => {
  try {
    const activities = await Activity.find()
      .sort({ rating: -1 })
      .limit(10)
      .select('name city country type description cost duration image rating');

    res.json(new ApiResponse(200, activities));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const getUserTrends = async (req, res, next) => {
  try {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const [userGrowth, tripGrowth] = await Promise.all([
      User.aggregate([
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
      ]),
      Trip.aggregate([
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
      ]),
    ]);

    res.json(
      new ApiResponse(200, {
        userGrowth,
        tripGrowth,
      })
    );
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search = '' } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const query = search
      ? {
          $or: [
            { fullName: new RegExp(search, 'i') },
            { email: new RegExp(search, 'i') },
          ],
        }
      : {};

    const [users, total] = await Promise.all([
      User.find(query)
        .select('-password')
        .limit(parseInt(limit))
        .skip(skip)
        .sort({ createdAt: -1 }),
      User.countDocuments(query),
    ]);

    res.json(
      new ApiResponse(200, {
        users,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit)),
        },
      })
    );
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

module.exports = {
  getAdminStats,
  getPopularCities,
  getPopularActivities,
  getUserTrends,
  getUsers,
};

