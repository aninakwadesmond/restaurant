const { Orders } = require('../models/orders');

const { validateOrderRequest } = require('../validators/order-validator');
const _ = require('lodash');

async function postOrderService(req, res) {
  const { error } = validateOrderRequest({
    products: req.body.products,
    user: req.user.id,
  });
  if (error) {
    const errorPackage = error.details.map((detail) => ({
      field: detail.path[0],
      message: detail.message,
    }));

    return res.status(400).json({ success: false, errorPackage });
  }

  const { products } = req.body;
  const { id: user } = req.user;
  try {
    const existUser = await Orders.findOne({ user });

    console.log('existeduser', existUser, products, user);

    if (existUser) {
      const updateOrders = await Orders.findOneAndUpdate(
        { user },
        {
          $set: { products: [...existUser.products, products] },
        },
        { new: true },
      );

      return res.status(200).json({ success: false, data: updateOrders });
    }
    const newOrder = await Orders.create({ user, products });
    console.log(newOrder);

    const data = await Orders.findOne({ user }).populate('products');

    console.log('data', data);

    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error?.message || 'Something went wrong',
    });
  }
}

async function getOrderService(req, res) {
  const { id } = req.user;

  console.log('id', id);

  try {
    const userOrders = await Orders.findOne({ user: id }).populate('products');

    console.log('userOrder', userOrders);

    if (!userOrders) return res.status(201).json({ succes: true, data: [] });

    return res.status(201).json({ succes: true, data: userOrders });
  } catch (error) {
    return res.status(400).json({
      success: true,
      message: error?.message || 'Something went wrong',
    });
  }
}

async function deleteSingleOrderService(req, res) {
  if (!req.params?.id)
    return res
      .status(400)
      .json({ success: false, message: 'Invalid mongoose ID' });
  try {
    const userExist = await Orders.findOne({ user: req.user?.id });

    console.log('id', req.params?.id, 'userId', req.user?.id);
    console.log('userExist', userExist);
    const newProduct = await Orders.findOneAndUpdate(
      { user: req.user?.id },
      {
        $set: {
          products: [...userExist.products].filter((product) => {
            console.log('check', product, req.params.id);
            // console.log(
            //   'product === req.params.id',
            //   product.toString() === req.params.id,
            // );

            return product.toString() !== req.params.id;
          }),
        },
      },
      { new: true },
    ).populate('products');

    return res.status(200).json({ success: true, data: newProduct });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error?.message || 'Something went wrong',
    });
  }
}
module.exports = {
  postOrderService,
  getOrderService,
  deleteSingleOrderService,
};
