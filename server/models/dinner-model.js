const mongoose = require('mongoose');

const dinnerSchema = new mongoose.Schema(
  {
    image: { type: String, required: true, trim: true },
    heading: {
      type: String,
      requiured: true,
      trim: true,
      minlength: 3,
      maxlength: 50,
    },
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
    slots: [{ type: Number, min: 1, required: true }],
  },
  { timestamps: true },
);

const Dinner = mongoose.model('Dinner', dinnerSchema);

module.exports = { Dinner };
