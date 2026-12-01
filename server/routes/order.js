const { Router } = require('express');
const {
  postOrder,
  getOrders,
  deleteSingleOrder,
} = require('../controllers/orderController');
const { validateUserToken } = require('../auth/user-service');

const order = Router();

order
  .route('/')
  .post([validateUserToken], postOrder)
  .get([validateUserToken], getOrders);

order.route('/:id').delete([validateUserToken], deleteSingleOrder);

module.exports = { order };
