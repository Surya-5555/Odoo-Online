const ApiError = require('../utils/apiError');

const adminAuth = async (req, res, next) => {
  try {
    if (!req.user) {
      return next(new ApiError(401, 'Authentication required'));
    }

    if (req.user.role !== 'admin') {
      return next(new ApiError(403, 'Admin access required'));
    }

    next();
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

module.exports = adminAuth;

