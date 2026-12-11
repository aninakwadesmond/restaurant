const mongoose = require('mongoose');

const restauratInfo = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Users',
      required: true,
    },
    restaurantName: { type: String, trim: true, required: true, minlength: 2 },
    bookingCode: { type: String, trim: true, required: true, minlength: 2 },
    guest: { type: Number, required: true, min: 1 },
    time: { type: String, trim: true, required: true },
    date: { type: Date, default: Date.now },
    slots: { type: [String], required: true },
    status: {
      type: String,
      enum: ['processing', 'complete', 'cancelled'],
      default: 'processing',
    },
  },
  { timestamps: true },
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Users',
      required: true,
    },

    products: [
      { type: mongoose.Schema.Types.ObjectId, ref: 'Dinner', required: true },
    ],

    ordersDetails: { type: [restauratInfo], reqired: true },

    total: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const Orders = mongoose.model('Order', orderSchema);

module.exports = { Orders };
