const {
  getAllDinnerService,
  getSeletedDinnerService,
  addRestaurantService,
  updateCustomerStatusService,
  getRestaurantOwnersService,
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

async function updateCustomerStatus(req, res) {
  updateCustomerStatusService(req, res);
}

async function getRestaurantOwners(req, res) {
  getRestaurantOwnersService(req, res);
}

module.exports = {
  getAllDinner,
  getSeletedDinner,
  getSeletedDinnerService,
  addRestaurant,
  updateCustomerStatus,
  getRestaurantOwners,
};
