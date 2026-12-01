const { isValidObjectId } = require('mongoose');
const { Dinner } = require('../models/dinner-model');
const { validateDinner } = require('../validators/dinner-validator');

async function getAllDinnerServicepost(req, res) {
  const { error } = validateDinner({ ...req.body, image: req.file?.filename });

  if (error) {
    const errorMessage = error.details.map((detail) => ({
      field: detail.path[0],
      message: detail.message,
    }));

    return res.status(400).json({ success: false, message: errorMessage });
  }
}

async function getAllDinnerService(req, res) {
  const reqQuery = req.query;

  const limit = +reqQuery.limit || 4;
  const pages = +reqQuery.page || 1;

  let skip = (pages - 1) * limit;
  const totalCOunt = await Dinner.countDocuments();

  if (skip >= totalCOunt) {
    skip = 1;
  }
  try {
    const users = await Dinner.find().skip(skip).limit(limit);

    return res
      .status(200)
      .json({ success: true, result: totalCOunt, data: users });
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

module.exports = { getAllDinnerService, getSeletedDinnerService };
