const City = require('../models/City');
const Activity = require('../models/Activity');
const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');

const searchCities = async (req, res, next) => {
  try {
    const { q, limit = 10 } = req.query;

    let query = {};
    if (q) {
      query = { $text: { $search: q } };
    }

    const cities = await City.find(query)
      .limit(parseInt(limit))
      .select('name country countryCode image costIndex popularity description')
      .sort(q ? { score: { $meta: 'textScore' } } : { popularity: -1 });

    res.json(new ApiResponse(200, cities));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const getCityActivities = async (req, res, next) => {
  try {
    const { city, country, type, limit = 6 } = req.query;

    const query = {};
    if (city) query.city = new RegExp(city, 'i');
    if (country) query.country = new RegExp(country, 'i');
    if (type) query.type = type;

    const activities = await Activity.find(query)
      .limit(parseInt(limit))
      .select('name city country type description cost duration image rating')
      .sort({ rating: -1 });

    res.json(new ApiResponse(200, activities));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const getSuggestions = async (req, res, next) => {
  try {
    const { city } = req.query;

    const [cities, activities] = await Promise.all([
      City.find(city ? { name: new RegExp(city, 'i') } : {})
        .limit(3)
        .select('name country countryCode image costIndex popularity description')
        .sort({ popularity: -1 }),
      Activity.find(city ? { city: new RegExp(city, 'i') } : {})
        .limit(3)
        .select('name city country type description cost duration image rating')
        .sort({ rating: -1 }),
    ]);

    res.json(new ApiResponse(200, { cities, activities }));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

module.exports = {
  searchCities,
  getCityActivities,
  getSuggestions,
};

