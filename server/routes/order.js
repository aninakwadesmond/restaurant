const { Router } = require('express');
const {
  postOrder,
  getOrders,
  deleteSingleOrder,
  getOwnerOrders,
  removeOrder,
  getAllOrders,
} = require('../controllers/orderController');
const { validateUserToken } = require('../auth/user-service');
const { isAdmin } = require('../auth/isAdmin');

const order = Router();

order
  .route('/')
  .post([validateUserToken], postOrder)
  .get([validateUserToken], getOrders);

order.route('/getAll').get([validateUserToken, isAdmin], getAllOrders);
order
  .route('/:id')
  .delete([validateUserToken], deleteSingleOrder)
  .get([validateUserToken], getOwnerOrders);

order.route('/owner/:id').delete([validateUserToken], removeOrder);

module.exports = { order };
