const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { verifyAdmin, isAdmin } = require('../config/admin');


const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;


    if (isAdmin(email)) {
      return res.status(400).json({
        success: false,
        message: 'Cannot register as admin through this route'
      });
    }

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email and password'
      });
    }

    if (name.length < 2 || name.length > 50) {
      return res.status(400).json({
        success: false,
        message: 'Name must be between 2 and 50 characters'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      });
    }

    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email'
      });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }


    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      isActive: true
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        isActive: user.isActive,
        isAdmin: false, 
        token: token
      },
      message: 'User registered successfully'
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

 
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }


    if (verifyAdmin(email, password)) {

      let adminUser = await User.findOne({ email: email.toLowerCase() });
      
      if (!adminUser) {
        adminUser = await User.create({
          name: 'System Administrator',
          email: email.toLowerCase().trim(),
          password: 'admin123', 
          isActive: true
        });
      }

      const token = generateToken(adminUser._id);

      return res.json({
        success: true,
        data: {
          _id: adminUser._id,
          name: adminUser.name,
          email: adminUser.email,
          profileImage: adminUser.profileImage,
          isActive: adminUser.isActive,
          isAdmin: true,
          token: token
        },
        message: 'Admin login successful'
      });
    }


    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }


    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Your account has been blocked. Please contact administrator.'
      });
    }


    const isPasswordMatch = await user.matchPassword(password);
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        isActive: user.isActive,
        isAdmin: false, 
        token: token
      },
      message: 'Login successful'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { isAdmin } = require('../config/admin');
    
    const userData = {
      ...user.toObject(),
      isAdmin: isAdmin(user.email)
    };

    res.json({
      success: true,
      data: userData
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};