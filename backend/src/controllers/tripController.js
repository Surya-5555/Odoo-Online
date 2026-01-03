const Trip = require('../models/Trip');
const City = require('../models/City');
const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');

const getUserTrips = async (req, res, next) => {
  try {
    const { status, limit = 10, page = 1, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
    const userId = req.user._id;

    const query = { userId };
    if (status) {
      query.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const trips = await Trip.find(query)
      .sort(sortOptions)
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Trip.countDocuments(query);

    res.json(
      new ApiResponse(200, {
        trips,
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

const getTrip = async (req, res, next) => {
  try {
    const { tripId } = req.params;
    const userId = req.user._id;

    const trip = await Trip.findOne({ _id: tripId, userId });
    if (!trip) {
      return next(new ApiError(404, 'Trip not found'));
    }

    res.json(new ApiResponse(200, trip));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const getPublicTrip = async (req, res, next) => {
  try {
    const { tripId } = req.params;

    const trip = await Trip.findOne({ _id: tripId, isPublic: true });
    if (!trip) {
      return next(new ApiError(404, 'Public trip not found'));
    }

    res.json(new ApiResponse(200, trip));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const createTrip = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { name, description, coverPhoto, startDate, endDate } = req.body;

    if (!name || !startDate || !endDate) {
      return next(new ApiError(400, 'Name, start date, and end date are required'));
    }

    const trip = await Trip.create({
      name,
      description: description || '',
      coverPhoto: coverPhoto || '',
      startDate,
      endDate,
      userId,
      status: 'draft',
    });

    res.status(201).json(new ApiResponse(201, trip, 'Trip created successfully'));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const updateTrip = async (req, res, next) => {
  try {
    const { tripId } = req.params;
    const userId = req.user._id;
    const updateData = req.body;

    const trip = await Trip.findOneAndUpdate(
      { _id: tripId, userId },
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!trip) {
      return next(new ApiError(404, 'Trip not found'));
    }

    res.json(new ApiResponse(200, trip, 'Trip updated successfully'));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const updateTripStops = async (req, res, next) => {
  try {
    const { tripId } = req.params;
    const userId = req.user._id;
    const { stops } = req.body;

    if (!Array.isArray(stops)) {
      return next(new ApiError(400, 'Stops must be an array'));
    }

    // Calculate total budget from stops
    const totalBudget = stops.reduce((sum, stop) => sum + (stop.budget || 0), 0);

    const trip = await Trip.findOneAndUpdate(
      { _id: tripId, userId },
      { 
        $set: { 
          stops: stops.map((stop, index) => ({
            ...stop,
            order: index,
          })),
          'budget.total': totalBudget,
        }
      },
      { new: true, runValidators: true }
    );

    if (!trip) {
      return next(new ApiError(404, 'Trip not found'));
    }

    res.json(new ApiResponse(200, trip, 'Trip stops updated successfully'));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const copyTrip = async (req, res, next) => {
  try {
    const { tripId } = req.params;
    const userId = req.user._id;

    const originalTrip = await Trip.findOne({ _id: tripId, isPublic: true });
    if (!originalTrip) {
      return next(new ApiError(404, 'Public trip not found'));
    }

    const newTrip = await Trip.create({
      name: `${originalTrip.name} (Copy)`,
      description: originalTrip.description,
      coverPhoto: originalTrip.coverPhoto,
      startDate: originalTrip.startDate,
      endDate: originalTrip.endDate,
      userId,
      stops: originalTrip.stops,
      budget: originalTrip.budget,
      status: 'draft',
      isPublic: false,
    });

    res.status(201).json(new ApiResponse(201, newTrip, 'Trip copied successfully'));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const deleteTrip = async (req, res, next) => {
  try {
    const { tripId } = req.params;
    const userId = req.user._id;

    const trip = await Trip.findOneAndDelete({ _id: tripId, userId });
    if (!trip) {
      return next(new ApiError(404, 'Trip not found'));
    }

    res.json(new ApiResponse(200, null, 'Trip deleted successfully'));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [totalTrips, upcomingTrips, totalBudget, recentTrips] = await Promise.all([
      Trip.countDocuments({ userId }),
      Trip.countDocuments({ userId, startDate: { $gte: new Date() }, status: { $ne: 'cancelled' } }),
      Trip.aggregate([
        { $match: { userId } },
        { $group: { _id: null, total: { $sum: '$budget.total' } } },
      ]),
      Trip.find({ userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('name startDate endDate status coverPhoto stops budget'),
    ]);

    const totalBudgetAmount = totalBudget[0]?.total || 0;

    res.json(
      new ApiResponse(200, {
        totalTrips,
        upcomingTrips,
        totalBudget: totalBudgetAmount,
        recentTrips,
      })
    );
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const getRecommendedCities = async (req, res, next) => {
  try {
    const cities = await City.find()
      .sort({ popularity: -1 })
      .limit(6)
      .select('name country countryCode image costIndex popularity description');

    res.json(new ApiResponse(200, cities));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

module.exports = {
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
};
