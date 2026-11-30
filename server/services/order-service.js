const { Orders } = require('../models/orders');

const { validateOrderRequest } = require('../validators/order-validator');
const _ = require('lodash');

async function postOrderService(req, res) {
  const { error } = validateOrderRequest(req.body);
  if (error) {
    const errorPackage = error.details.map((detail) => ({
      field: detail.path[0],
      message: detail.message,
    }));

    return res.status(400).json({ success: false, errorPackage });
  }

  const { user, products } = req.body;
  try {
    const existUser = await Orders.findById(id);

    if (existUser) {
      const updateOrders = await Orders.findByIdAndUpdate(id, {
        $set: { products: [...existUser.products, products] },
      });

      return res.status(200).json({ success: false, data: updateOrders });
    }
    const newOrder = await Orders.create(
      _.pick(req.body, ['user', 'products']),
    );

    return res.status(200).json({ success: false, data: newOrder });
  } catch (error) {
    return res.status(500).json({
      success: true,
      message: error?.message || 'Something went wrong',
    });
  }
}

module.exports = { postOrderService };
