const multer = require('multer');
const path = require('node:path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uploadName = `${Date.now()}-${Math.floor(Math.random() * 1e9)}`;

    cb(null, uploadName + path.extname(file.originalname));
  },
});

const uploadDinner = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('file type should only be image'));
    }
  },
  limits: 5 * 1024 * 1024,
});

module.exports = { uploadDinner };
