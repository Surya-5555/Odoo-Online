const User = require('../models/User');
const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json(new ApiResponse(200, user));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const { fullName, location, bio, nativeLanguage, savedDestinations } = req.body;
    
    const updateData = {};
    if (fullName) updateData.fullName = fullName;
    if (location !== undefined) updateData.location = location;
    if (bio !== undefined) updateData.bio = bio;
    if (nativeLanguage) updateData.nativeLanguage = nativeLanguage;
    if (savedDestinations) updateData.savedDestinations = savedDestinations;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(new ApiResponse(200, user, 'Profile updated successfully'));
  } catch (error) {
    next(new ApiError(500, error.message));
  }
};

module.exports = {
  getProfile,
  updateProfile,
};
