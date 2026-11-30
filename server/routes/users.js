const { Router } = require('express');
const {
  getUsers,
  registerUser,
  updateUser,
  deleteUser,
  loginUser,
  logoutUser,
  getUserById,
  verifyToken,
  uploadProductImage,
} = require('../controllers/userController');
const { validateUserToken } = require('../auth/user-service');
const { isAdmin } = require('../auth/isAdmin');
const upload = require('../utils/multer');

const userRegister = Router();

userRegister.route('/').get(getUsers).post(registerUser);

userRegister.route('/verifyToken').get(verifyToken);
userRegister.route('/user').get([validateUserToken], getUserById);
userRegister
  .route('/:id')
  .put(updateUser)
  .delete([validateUserToken, isAdmin], deleteUser)
  .get([validateUserToken], getUserById);

userRegister.route('/login').post(loginUser);

userRegister.route('/logout').post(logoutUser);

userRegister.route('/image').post([upload.single('image')], uploadProductImage);

module.exports = userRegister;
