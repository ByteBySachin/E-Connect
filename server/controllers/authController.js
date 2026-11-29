const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { fullName, name, email, phone, password } = req.body;
    const userName = fullName || name;

    if (!userName || !email || !password || !phone) {
      throw new ApiError(400, 'Please provide all required fields: name, email, phone, password');
    }

    // Check if user already exists
    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      throw new ApiError(409, 'An account with this email address already exists.');
    }

    // Create user
    const user = await User.create({
      name: userName,
      email: email.toLowerCase(),
      phone,
      password,
      role: 'user', // default role
    });

    // Generate JWT and set HttpOnly cookie
    const token = generateToken(res, user._id, user.role);

    // Return user without password
    const userResponse = {
      _id: user._id,
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      avatar: user.profileImage,
      location: `${user.city}, ${user.state}`,
      city: user.city,
      state: user.state,
      bio: user.bio,
      rating: user.rating,
      reviewCount: user.reviewCount,
      verified: user.verified,
      memberSince: user.createdAt,
    };

    return res
      .status(201)
      .json(new ApiResponse(201, { user: userResponse, token }, 'User registered successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & get token in cookie
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(400, 'Please provide both email and password');
    }

    // Explicitly select password field
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      throw new ApiError(401, 'Invalid credentials. No user found with this email.');
    }

    if (!user.isActive) {
      throw new ApiError(403, 'Account is inactive. Please contact support.');
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      throw new ApiError(401, 'Invalid credentials. Incorrect password.');
    }

    // Generate JWT in cookie
    const token = generateToken(res, user._id, user.role);

    const userResponse = {
      _id: user._id,
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      avatar: user.profileImage,
      location: `${user.city}, ${user.state}`,
      city: user.city,
      state: user.state,
      bio: user.bio,
      rating: user.rating,
      reviewCount: user.reviewCount,
      verified: user.verified,
      memberSince: user.createdAt,
    };

    return res
      .status(200)
      .json(new ApiResponse(200, { user: userResponse, token }, 'Login successful'));
  } catch (error) {
    next(error);
  }
};

// @desc    Log out user & clear cookie
// @route   POST /api/auth/logout
// @access  Public
const logoutUser = async (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  });

  return res.status(200).json(new ApiResponse(200, null, 'Logged out successfully'));
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
const getCurrentUser = async (req, res, next) => {
  try {
    const user = req.user;
    const userResponse = {
      _id: user._id,
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      avatar: user.profileImage,
      location: `${user.city}, ${user.state}`,
      city: user.city,
      state: user.state,
      bio: user.bio,
      rating: user.rating,
      reviewCount: user.reviewCount,
      verified: user.verified,
      memberSince: user.createdAt,
    };

    return res.status(200).json(new ApiResponse(200, { user: userResponse }));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getCurrentUser,
};
