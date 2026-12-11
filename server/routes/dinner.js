const { Router } = require('express');
const {
  getAllDinner,
  getSeletedDinner,
  addRestaurant,
  updateCustomerStatus,
  getRestaurantOwners,
} = require('../controllers/dinnerController');
const { uploadDinner } = require('../utils/dinner-multer');
const { validateUserToken } = require('../auth/user-service');
const upload = require('../utils/multer');
const { isAdmin } = require('../auth/isAdmin');

const dinner = Router();

dinner
  .route('/')
  // .post([uploadDinner.single('image')], getAllDinner)
  .get(getAllDinner)
  .post([validateUserToken], upload.single('image'), addRestaurant);

dinner.route('/owners').get([validateUserToken, isAdmin], getRestaurantOwners);

dinner.route('/:id').get(getSeletedDinner);

dinner
  .route('/modify/:id')
  .post([validateUserToken, isAdmin], updateCustomerStatus);

module.exports = { dinner };
