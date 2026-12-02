const {
  getAllDinnerService,
  getSeletedDinnerService,
  addRestaurantService,
} = require('../services/dinner-service');

async function getAllDinner(req, res) {
  getAllDinnerService(req, res);
}
async function getSeletedDinner(req, res) {
  getSeletedDinnerService(req, res);
}

async function addRestaurant(req, res) {
  addRestaurantService(req, res);
}

module.exports = {
  getAllDinner,
  getSeletedDinner,
  getSeletedDinnerService,
  addRestaurant,
};
