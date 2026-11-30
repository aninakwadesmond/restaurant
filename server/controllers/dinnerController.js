const {
  getAllDinnerService,
  getSeletedDinnerService,
} = require('../services/dinner-service');

async function getAllDinner(req, res) {
  getAllDinnerService(req, res);
}
async function getSeletedDinner(req, res) {
  getSeletedDinnerService(req, res);
}

module.exports = { getAllDinner, getSeletedDinner, getSeletedDinnerService };
