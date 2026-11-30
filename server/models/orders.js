const mongoose = require('mongoose');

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

    total: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const Orders = mongoose.model('Order', orderSchema);

module.exports = { Orders };
