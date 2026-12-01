const {
  postOrderService,
  getOrderService,
  deleteSingleOrderService,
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

module.exports = { postOrder, getOrders, deleteSingleOrder };
