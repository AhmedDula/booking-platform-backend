const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
    },
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['standard', 'deluxe', 'suite', 'presidential'],
      default: 'deluxe',
    },
    pricePerNight: { type: Number, required: true, min: 0 },
    capacity: { type: Number, required: true, min: 1 },
    totalUnits: { type: Number, default: 1, min: 1 },
    amenities: [{ type: String, trim: true }],
    images: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

roomSchema.index({ property: 1 });

module.exports = mongoose.model('Room', roomSchema);
