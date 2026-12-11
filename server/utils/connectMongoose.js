const mongoose = require('mongoose');
const { Dinner } = require('../models/dinner-model');
const { DINNERS } = require('../constant/DINNERS');

async function connectMongoose() {
  try {
    console.log('mongourl', process.env.MONGO_URL);
    await mongoose.connect(process.env.MONGO_URL);

    console.log('afterConnects', process.env.MONGO_URL);

    // have 10 product stored in the db
    // const getDinners = await Dinner.find().skip(0).limit(10);

    // if (getDinners.length > 0) {
    //   console.log('Connected to db');
    //   return;
    // }
    // await Dinner.insertMany(DINNERS);
    console.log('Connected to db');
  } catch (error) {
    console.error(error);
    throw new Error(error?.message || error);
  }
}

module.exports = { connectMongoose };
