const { Orders } = require('../models/orders');

const { validateOrderRequest } = require('../validators/order-validator');
const _ = require('lodash');

async function postOrderService(req, res) {
  // console.log('start');
  // console.log('req-body', req.body);

  const { ordersDetails } = req.body;
  const setOrdersDetails = { ...ordersDetails, productId: req.body.products };

  console.log('slots', ordersDetails.slots, ordersDetails.slots[0]);

  // console.log('setOrders', setOrdersDetails);
  const { error } = validateOrderRequest({
    ...req.body,
    ordersDetails: setOrdersDetails,
    user: req.user.id,
  });
  if (error) {
    const errorPackage = error.details.map((detail) => ({
      field: detail.path[0],
      message: detail.message,
    }));

    // console.log('no error', errorPackage);

    return res.status(400).json({ success: false, errorPackage });
  }

  const { products } = req.body;
  const { id: user } = req.user;
  try {
    const existUser = await Orders.findOne({ user });

    // console.log('existeduser', existUser, products, user);

    if (existUser) {
      const updateOrders = await Orders.findOneAndUpdate(
        { user },
        {
          $set: {
            products: [...existUser.products, products],
            ordersDetails: [...existUser.ordersDetails, setOrdersDetails],
          },
        },
        { new: true },
      );

      return res.status(200).json({ success: true, data: updateOrders });
    }
    const newOrder = await Orders.create({
      user,
      products,
      ordersDetails: setOrdersDetails,
    });
    // console.log(newOrder);

    const data = await Orders.findOne({ user }).populate('products');

    // console.log('data', data);

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.log(('error message', error?.message));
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

    return res.status(201).json({
      success: true,
      data: userOrders,
    });
  } catch (error) {
    return res.status(400).json({
      success: true,
      message: error?.message || 'Something went wrong',
    });
  }
}

async function deleteSingleOrderService(req, res) {
  let index = null;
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
          products: [...userExist.products].filter((product, i) => {
            console.log('check', product, req.params.id);
            // console.log(
            //   'product === req.params.id',
            //   product.toString() === req.params.id,
            // );
            // if (product.toString() === req.params.id) {
            //   index = i;
            // }

            return product.toString() !== req.params.id;
          }),

          ordersDetails: [...userExist.ordersDetails].filter(
            (order) => order.productId.toString() !== req.params.id,
          ),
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

async function getOwnerOrderServices(req, res) {
  const user = req.user.id || req.params?.id;

  try {
    const owner = await Orders.findOne({ user });

    console.log('owner');

    if (!owner) {
      return res.status(400).json({ success: true, message: 'No ordes yet !' });
    }

    const ordersNotCancelled = {
      ...owner,
      ordersDetails: [...owner.ordersDetails].filter(
        (order) => order.status !== 'cancelled' || order.status !== 'completed',
      ),
    };

    console.log('ordersNotCalled');

    return res.status(200).json({
      success: true,
      data: {
        user: owner.user,
        product: owner.products,
        ordersDetails: [...owner.ordersDetails].filter((order) => {
          return order.status !== 'cancelled' && order.status !== 'completed';
        }),
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error?.message || 'Something went wrong',
    });
  }
}

async function removeOrderService(req, res) {
  const user = req.user?.id;

  // console.log('user start ', user);

  if (!req.params?.id)
    return res
      .status(400)
      .json({ success: false, message: 'productId is required' });
  try {
    const existOrder = await Orders.findOne({ user });
    if (!existOrder)
      return res
        .status(400)
        .json({ success: false, message: 'User does not exist !' });

    // console.log(
    //   'userexist',
    //   [...existOrder.ordersDetails].map((order) => {
    //     if (order.productId.toString() === req.params?.id) {
    //       order.status = 'cancelled';
    //       return order;
    //     }
    //     return order;
    //   }),
    // );
    await Orders.findOneAndUpdate(
      { user },
      {
        $set: {
          ordersDetails: [...existOrder.ordersDetails].map((order) => {
            if (order.productId.toString() === req.params?.id) {
              order.status = req.query?.status || 'cancelled';
              return order;
            }
            return order;
          }),
        },
      },
    );

    return res.status(200).json({
      success: true,
      message: 'successfully upadateed product to removed',
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error?.message || 'Something went wrong',
    });
  }
}

async function getAllOrderServices(req, res) {
  const page = req.query?.page || 1;
  const limit = req.query?.limit || 10;
  const results = await Orders.countDocuments();

  let skip = null;
  if (skip >= results) {
    skip = 1;
  }

  skip = (page - 1) * limit;

  try {
    const data = await Orders.find()
      .populate('products')
      .sort({ createdAt: -1, _id: -1, price: 1 })
      .skip(skip)
      .limit(limit)
      .lean();

    return res.status(200).json({
      success: true,
      results,
      data,
      pagination: { page, limit, pages: Math.ceil(results / limit) },
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error?.message });
  }
}
module.exports = {
  postOrderService,
  getOrderService,
  deleteSingleOrderService,
  getOwnerOrderServices,
  removeOrderService,
  getAllOrderServices,
};
