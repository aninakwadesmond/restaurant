const { Router } = require('express');
const {
  getAllDinner,
  getSeletedDinner,
} = require('../controllers/dinnerController');
const { uploadDinner } = require('../utils/dinner-multer');

const dinner = Router();

dinner
  .route('/')
  // .post([uploadDinner.single('image')], getAllDinner)
  .get(getAllDinner);

dinner.route('/:id').get(getSeletedDinner);

module.exports = { dinner };
