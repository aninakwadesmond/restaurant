const _ = require('lodash');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const { Users } = require('../models/user-model');
const {
  validateUser,
  validateUserLogin,
} = require('../validators/user-validator');
const { cookiesOptions } = require('../utils/cookiesOptions');
const { cloudinary } = require('../config/cloudinary');

async function registerUserService(body, req, res) {
  const { error } = validateUser(body);

  if (error) {
    const errorsWithoutPassword = error.details
      .filter((detail) => detail.path[0] !== 'password')
      .map((detail) => ({
        field: detail.path[0],
        message: detail.message,
      }));

    const passwordErrors = error.details
      .filter((details) => details.path[0] === 'password')
      .reduce(
        (acc, cur) => {
          return {
            field: 'password',
            message: [...acc.message, cur.message],
            // .map((message) =>
            //   message.replace(/^"password"\s*/, 'password'),
            // ),
            // .map((mess) => mess.replace(/^should /, '')),
          };
        },
        { path: 'password', message: [] },
      );

    console.log(
      'passwordError',
      passwordErrors,
      passwordErrors['message'],
      passwordErrors.message,
    );
    const modifiedPasswordError = {
      ...passwordErrors,
      message: passwordErrors['message'].join('\n'),
    };

    console.log('modified', modifiedPasswordError);

    const errors = [...errorsWithoutPassword, modifiedPasswordError].filter(
      (error) => error.message.length > 0,
    );

    return res.status(400).json({
      success: false,
      message: 'Validation  failed',
      errors,
      errorMessage: error['Error'],
    });
  }

  try {
    const { email, ghanaCard } = req.body;

    const userExist = await Users.findOne({ $or: [{ email }, { ghanaCard }] });
    if (userExist) {
      return res.status(401).json({
        success: false,
        message: 'user already exist .Please login',
      });
    }

    // create new User if not exist;

    const user = await Users.create(
      _.pick(req.body, [
        'fullName',
        'email',
        'password',
        'phoneNumber',
        'ghanaCard',
      ]),
    );

    const token = user.genAuthToken();

    res.cookie('jwt', token, cookiesOptions);

    return res.status(200).json({
      success: true,
      message: 'User successfully created ',
      user: _.pick(user, ['fullName', 'email', 'phoneNumber']),
    });
  } catch (error) {
    return res
      .status(400)
      .json({ sucess: false, message: error?.message || error });
  }
}

async function getUsersServices(req, res) {
  const reqObj = req.query;

  const pages = reqObj?.pages || 1;
  const limit = reqObj.limit || 5;
  let skip = (pages - 1) * limit;

  const result = await Users.countDocuments();

  if (skip >= result) {
    skip = 1;
  }

  try {
    const getAllUsers = await Users.find().skip(skip).limit(limit);

    return res.status(200).json({ success: true, result, data: getAllUsers });
  } catch (error) {
    return res
      .status(400)
      .json({ success: false, message: 'failed to get data' });
  }
}

async function logoutUserServer(req, res) {
  res.clearCookie('jwt', { ...cookiesOptions, maxAge: undefined });

  return res
    .status(200)
    .json({ success: true, message: 'successfully logout' });
}

async function loginUserService(req, res) {
  // recieve email, password, ghanacard
  const { error } = validateUserLogin(req.body);
  if (error) {
    const errorWithoutPassword = error.details
      .filter((detail) => detail.path[0] !== 'password')
      .map((detail) => ({ field: detail.path[0], message: detail.message }));

    let errorPassword = error.details
      .filter((detail) => detail.path[0] === 'password')
      .map((detail) => ({ field: detail.path[0], message: detail.message }))
      .reduce(
        (acc, cur) => ({
          field: 'password',
          message: [...acc.message, cur.message],
        }),
        { field: 'password', message: [] },
      );

    errorPassword = {
      ...errorPassword,
      message: [...errorPassword.message].join('\n'),
    };
    const errors = [...errorWithoutPassword, errorPassword].filter(
      (error) => error.message.length > 0,
    );

    console.log('errors', errors);

    return res
      .status(400)
      .json({ success: false, message: 'failed validation', errors });
  }

  // userexist?

  const { email, password } = req.body;
  try {
    const userExist = await Users.findOne({
      $or: [{ email }, { password }],
    }).select('fullName , email , phoneNumber , password , role');

    console.log('userExist', userExist);

    if (!userExist)
      return res
        .status(400)
        .json({ success: false, message: 'Invalid emial or password' });

    console.log('before password', userExist);
    const isSamePassword = await userExist.comparePassword(password);
    console.log('after password', isSamePassword);

    if (!isSamePassword)
      return res
        .status(400)
        .json({ success: false, message: 'Invalid2 emial or password' });

    const token = userExist.genAuthToken();
    console.log('token', token);

    res.cookie('jwt', token, cookiesOptions);

    return res.status(200).json({
      success: true,
      message: 'Successfully login',
      data: _.pick(userExist, ['fullName', 'email', 'phoneNumber', 'role']),
    });
  } catch (error) {
    return res
      .status(400)
      .json({ success: true, message: error?.message || error });
  }

  // return res.status(200).send('pass');
}

async function getUserByIdServer(req, res) {
  const id = req.params?.id || req.user?.id;

  console.log('id', id, 'params', req.params?.id, 'user req', req.user?.id);

  if (!mongoose.isObjectIdOrHexString(id)) {
    return res
      .status(400)
      .json({ success: false, message: 'Invalid mongoose id' });
  }

  // const id = req.params?.id || req.user?.id;
  try {
    const user = await Users.findById(id).select(
      'fullName , email , phoneNumber , role ',
    );

    console.log('user to be sent', user);

    return res.status(200).json({ suceess: true, data: user });
  } catch (error) {
    return res
      .status(400)
      .json({ success: false, message: error?.message || error });
  }
}

async function updateUserServer(req, res) {
  const params = req.params;

  if (!mongoose.isObjectIdOrHexString(params.id))
    return res
      .status(400)
      .json({ success: false, message: 'Invalid mongoose id' });

  const { id } = req.params;

  try {
    const data = await Users.findById(id);
    if (!data)
      return res
        .status(400)
        .json({ success: false, message: 'User does not exist' });

    const updatedUser = await Users.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    return res
      .status(200)
      .json({ success: true, message: 'user succefully updated', updatedUser });
  } catch (error) {
    return res.status(400).json({ succes: false, message: error?.message });
  }
}

async function deleteUserServices(req, res) {
  if (!mongoose.isObjectIdOrHexString(req.params.id))
    return res
      .status(400)
      .json({ success: false, message: 'Invalid mongoose Id' });

  const { id } = req.params;

  try {
    const userExist = await Users.findById(id);
    if (!userExist)
      return res
        .status(400)
        .json({ status: false, message: 'User does not exist !' });
    await Users.findByIdAndDelete(id);
    return res
      .status(200)
      .json({ success: true, message: 'User successfully removed' });
  } catch (error) {
    return res
      .status(400)
      .json({ success: false, message: error.message || error });
  }
}

async function verifyTokenServer(req, res) {
  const token = req.cookies?.jwt || req.cookies?.token;

  console.log('token read', token);

  if (!token)
    return res
      .status(401)
      .json({ success: false, message: 'Unauthorized. Please login ' });

  try {
    const decode = jwt.decode(token, process.env.JWT_SECRET_KEY);

    const user = await Users.findById(decode.id).select(
      'fullName , email , phoneNumber, role ',
    );

    if (token) {
      return res.status(200).json({ success: true, data: user });
    }

    return res.status(400).json({ success: false, data: decode });
  } catch (error) {
    return res
      .status(400)
      .json({ success: false, message: 'Invalid token or token expired' });
  }
}

async function uploadProductImageService(req, res) {
  const uploadImageBuffer = (fileBuffer) => {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: 'my_app',
          resource_type: 'image',
        },
        (error, result) => {
          if (error) return reject(error);
          resolve({
            image_url: result.secure_url,
            public_id: result.public_id,
          });
        },
      );

      stream.end(fileBuffer);
    });
  };

  if (!req.file)
    return res.status(400).json({ succes: false, message: 'No image upload' });

  console.log('req.file', req.file, req.file?.buffer);

  try {
    const imageloader = await uploadImageBuffer(req.file.buffer);

    return res.status(200).json({ success: true, data: imageloader });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: error?.message || error });
  }
}

module.exports = {
  registerUserService,
  getUsersServices,
  logoutUserServer,
  loginUserService,
  getUserByIdServer,
  updateUserServer,
  deleteUserServices,
  verifyTokenServer,
  uploadProductImageService,
};
