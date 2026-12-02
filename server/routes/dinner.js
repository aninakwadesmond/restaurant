const { Router } = require('express');
const {
  getAllDinner,
  getSeletedDinner,
  addRestaurant,
} = require('../controllers/dinnerController');
const { uploadDinner } = require('../utils/dinner-multer');
const { validateUserToken } = require('../auth/user-service');
const upload = require('../utils/multer');

const dinner = Router();

dinner
  .route('/')
  // .post([uploadDinner.single('image')], getAllDinner)
  .get(getAllDinner)
  .post([validateUserToken], upload.single('image'), addRestaurant);

dinner.route('/:id').get(getSeletedDinner);

module.exports = { dinner };
