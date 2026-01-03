const mongoose = require('mongoose');

const citySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
      trim: true,
    },
    countryCode: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      default: '',
    },
    costIndex: {
      type: Number,
      default: 50,
    },
    popularity: {
      type: Number,
      default: 0,
    },
    coordinates: {
      lat: Number,
      lng: Number,
    },
    timezone: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

citySchema.index({ name: 'text', country: 'text' });
citySchema.index({ popularity: -1 });

const City = mongoose.model('City', citySchema);

module.exports = City;

