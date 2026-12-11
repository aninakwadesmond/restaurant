const mongoose = require('mongoose');

const dinnerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'Users' },
    restaurantName: {
      type: String,
      trim: true,
      lowercase: true,
      minlength: 3,
      required: true,
    },
    cusineType: { type: String, trim: true, lowercase: true, required: true },

    description: { type: String, required: true, trim: true, minlength: 3 },
    // image: { type: String, required: true, trim: true },
    image: { type: String, trim: true, required: true },
    heading: {
      type: String,
      requiured: true,
      trim: true,
      minlength: 3,
      maxlength: 50,
    },
    price: {
      type: String,
      enum: ['low', 'moderate', 'high', 'expensive'],
      default: 'moderate',
    },
    address: { type: String, trim: true, required: true, minlength: 3 },
    tags: { type: String, trim: true, required: true },
    capacity: { type: Number, min: 1, default: 20 },
    chef: { type: String, trim: true, required: true, minlength: 3 },
    slots: { type: [String], required: true },
    title: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
      maxlength: 60,
    },
    location: {
      type: String,
      trim: true,
      minlength: 3,
      maxlength: 60,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'canceled', 'completed'],
      default: 'pending',
    }, // slots: [{ type: Number, min: 1, required: true }],
  },
  { timestamps: true },
);

const Dinner = mongoose.model('Dinner', dinnerSchema);

module.exports = { Dinner };
