const { postOrderService } = require('../services/order-service');

async function postOrder(req, res) {
  postOrderService(req, res);
}

module.exports = { postOrder };
