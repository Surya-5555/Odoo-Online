const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['sightseeing', 'food', 'adventure', 'culture', 'nightlife', 'shopping', 'nature', 'other'],
      default: 'other',
    },
    description: {
      type: String,
      default: '',
    },
    cost: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number,
      default: 1,
    },
    image: {
      type: String,
      default: '',
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    coordinates: {
      lat: Number,
      lng: Number,
    },
  },
  { timestamps: true }
);

activitySchema.index({ name: 'text', description: 'text' });
activitySchema.index({ city: 1, country: 1 });
activitySchema.index({ type: 1 });

const Activity = mongoose.model('Activity', activitySchema);

module.exports = Activity;

