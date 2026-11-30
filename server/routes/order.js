const { Router } = require('express');
const { postOrder } = require('../controllers/orderController');

const order = Router();

order.route('/').post(postOrder);

module.exports = { order };
