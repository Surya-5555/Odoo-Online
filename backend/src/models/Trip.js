const mongoose = require('mongoose');

const stopSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  budget: {
    type: Number,
    default: 0,
  },
  activities: [{
    name: String,
    type: String,
    cost: Number,
    duration: Number,
    description: String,
    time: String,
  }],
  order: {
    type: Number,
    default: 0,
  },
}, { _id: true });

const tripSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    coverPhoto: {
      type: String,
      default: '',
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    stops: [stopSchema],
    budget: {
      total: {
        type: Number,
        default: 0,
      },
      transport: {
        type: Number,
        default: 0,
      },
      accommodation: {
        type: Number,
        default: 0,
      },
      activities: {
        type: Number,
        default: 0,
      },
      meals: {
        type: Number,
        default: 0,
      },
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['draft', 'planned', 'completed', 'cancelled'],
      default: 'draft',
    },
  },
  { timestamps: true }
);

tripSchema.index({ userId: 1, createdAt: -1 });
tripSchema.index({ isPublic: 1, createdAt: -1 });

const Trip = mongoose.model('Trip', tripSchema);

module.exports = Trip;

