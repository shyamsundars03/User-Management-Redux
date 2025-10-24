const express = require('express');
const {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  getUserById
} = require('../controllers/adminController');
const { protect, authorizeAdmin  } = require('../middleware/auth');

const router = express.Router();


router.use(protect);
router.use(authorizeAdmin);

router.route('/users')
  .get(getUsers)
  .post(createUser);

router.route('/users/:id')
  .get(getUserById)
  .put(updateUser)
  .delete(deleteUser);


























  
router.route('/profile')
  .get(async (req, res) => {
    try {
     
      const admin = await User.findById(req.user._id).select('-password');
      res.json({
        success: true,
        data: admin
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  })
  .put(async (req, res) => {
    try {
      const { name, email } = req.body;
      

      const updateData = { name: name.trim() };
      
      const admin = await User.findByIdAndUpdate(
        req.user._id, 
        updateData, 
        { new: true, runValidators: true }
      ).select('-password');

      res.json({
        success: true,
        data: admin,
        message: 'Profile updated successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  });




module.exports = router;