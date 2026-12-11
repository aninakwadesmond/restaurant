const { isValidObjectId } = require('mongoose');
const { Dinner } = require('../models/dinner-model');
const { validateDinner } = require('../validators/dinner-validator');

async function addRestaurantService(req, res) {
  console.log('hit start', {
    ...req.body,
    heading: req.body.cusineType,
    title: req.body.restaurantName,
    file: req.file,
  });
  const { error } = validateDinner({
    ...req.body,
    image: req.file.path,
    heading: req.body.cusineType,
    title: req.body.restaurantName,
    slots: JSON.parse(req.body.slots),
  });

  console.log('validation error');
  if (error) {
    const errorMessage = error.details.map((detail) => ({
      field: detail.path[0],
      message: detail.message,
    }));

    return res.status(400).json({ success: false, message: errorMessage });
  }

  console.log('after validation');

  const { id: user } = req.user;
  console.log('userid', user);

  try {
    const restaurant = await Dinner.create({
      ...req.body,
      user,
      heading: req.body.cusineType,
      title: req.body.restaurantName,
      slots: JSON.parse(req.body.slots),
      image: req.file.path,
    });
    return res.status(200).json({ success: true, data: restaurant });
  } catch (error) {
    console.log(error?.message);
    return res.status(500).json({
      success: false,
      message: error?.message || 'Something went wrong',
    });
  }

  return res.status(200).json({ success: true, data: { user, ...req.body } });
}

async function getAllDinnerService(req, res) {
  const reqQuery = req.query;

  const limit = +reqQuery.limit || 10;
  const pages = +reqQuery.page || 1;

  const search2 = req.query.search || '';

  function escapeRegex(value) {
    return value.replace(/[.*+?^{}()|[\]\\]/g, '\\$&');
  }

  const search = escapeRegex(search2);

  // console.log('searchQuery', search2);

  const filter = {
    $and: {
      $or: [
        { restaurantName: { $regex: search, option: 'i' } },
        { cusineType: { $regex: search, optiion: 'i' } },
        { description: { $regex: search, option: 'i' } },
      ],
      status: 'completed',
    },
  };

  let skip = (pages - 1) * limit;
  const totalCOunt = await Dinner.countDocuments();

  if (skip >= totalCOunt) {
    skip = 1;
  }
  try {
    console.log('before users', skip, limit);
    const users = await Dinner.find({
      $and: [
        {
          $or: [
            {
              restaurantName: { $regex: search, $options: 'i' },
            },
            { cusineType: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
          ],
        },
        { status: 'completed' },
      ],
    })
      .sort({ createdAt: -1, restaurantName: 1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    console.log('users', users);

    return res.status(200).json({
      success: true,
      result: totalCOunt,
      data: users,
      pagination: {
        total: totalCOunt,
        pages,
        limit,
        pageNumbers: Math.ceil(totalCOunt / limit),
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error?.message });
  }
}

async function getSeletedDinnerService(req, res) {
  const { id } = req.params;
  console.log('id', id);
  if (!isValidObjectId(id))
    return res
      .status(400)
      .json({ success: true, message: 'Invalid mongoose ID' });
  try {
    const user = await Dinner.findById(id);
    console.log('user', user);

    if (!user)
      return res
        .status(400)
        .json({ success: false, message: 'User is not found !' });

    return res.status(200).json({ succes: true, data: user });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error?.message || 'Something went wrong',
    });
  }
}

async function updateCustomerStatusService(req, res) {
  const page = req.query?.page || 1;
  const limit = req.query?.limit || 5;
  const state = req.query?.state || 'pending';
  const id = req.params?.id || '';

  const result = await Dinner.countDocuments();

  let skip = null;

  if (skip >= result) {
    skip = 0;
  }

  skip = (page - 1) * limit;

  try {
    await Dinner.findByIdAndUpdate(
      id,
      { $set: { status: state } },
      { new: true, runValidators: true },
    );

    const newDines = await Dinner.find()
      .sort({ createdAt: -1, _id: -1, price: 1 })
      .skip(skip)
      .limit(limit)
      .lean();

    return res.status(200).json({
      success: true,
      result,
      data: newDines,
      page,
      limit,
      pages: Math.ceil(result / limit),
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error?.message || 'Something went wrong',
    });
  }
}

async function getRestaurantOwnersService(req, res) {
  const filter = { status: 'pending' };
  const page = req.query.page || 1;
  const limit = req.query.limit || 5;
  let skip = null;

  const results = await Dinner.countDocuments(filter);

  if (skip >= results) {
    skip = 0;
  }

  skip = (page - 1) * limit;
  try {
    const pendingOwners = await Dinner.find(filter)
      .sort({ createdAt: -1, _id: -1, price: 1 })
      .skip(skip)
      .limit(limit)
      .lean();

    return res.status(200).json({
      status: 200,
      data: pendingOwners,
      results,
      pagination: {
        page,
        limit,
        pages: Math.ceil(results / limit),
      },
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error?.message || 'Something went wrong',
    });
  }
}

module.exports = {
  getAllDinnerService,
  getSeletedDinnerService,
  addRestaurantService,
  updateCustomerStatusService,
  getRestaurantOwnersService,
};
