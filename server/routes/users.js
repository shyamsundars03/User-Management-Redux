const express = require('express');
const {
  updateProfile,
  getProfile
} = require('../controllers/usersController');
const { protect } = require('../middleware/auth');


const upload = require('../middleware/upload');

const router = express.Router();

router.get('/profile', protect, getProfile);
router.put('/profile', protect, upload.single('profileImage'), updateProfile);

module.exports = router;