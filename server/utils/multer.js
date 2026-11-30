const multer = require('multer');
const path = require('node:path');

// const storage = multer.memoryStorage();

// const upload = multer({
//   storage,
//   limits: 5 * 1024 * 1024, //5MB,
//   fileFilter: (req, file, cb) => {
//     if (file.mimetype.startsWith('image/')) {
//       cb(null, true);
//     } else {
//       cb(new Error('File must be of type image'));
//     }
//   },
// });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },

  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;

    cb(null, uniqueName + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('only images file is required'));
    }
  },
  limits: 5 * 1024 * 1024,
});

module.exports = upload;
