const {
  postOrderService,
  getOrderService,
  deleteSingleOrderService,
  getOwnerOrderServices,
  removeOrderService,
  getAllOrderServices,
} = require('../services/order-service');

async function postOrder(req, res) {
  postOrderService(req, res);
}

async function getOrders(req, res) {
  getOrderService(req, res);
}

async function deleteSingleOrder(req, res) {
  deleteSingleOrderService(req, res);
}

async function getOwnerOrders(req, res) {
  getOwnerOrderServices(req, res);
}

async function removeOrder(req, res) {
  removeOrderService(req, res);
}

async function getAllOrders(req, res) {
  getAllOrderServices(req, res);
}

module.exports = {
  postOrder,
  getOrders,
  deleteSingleOrder,
  getOwnerOrders,
  removeOrder,
  getAllOrders,
};
