const User = require('../models/User');
const Listing = require('../models/Listing');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const imageService = require('../services/imageService');

// @desc    Get logged in user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) throw new ApiError(404, 'User not found');
    return res.status(200).json(new ApiResponse(200, { user }));
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) throw new ApiError(404, 'User not found');

    const { name, phone, city, state, location, bio, profileImage, avatar } = req.body;

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (city) user.city = city;
    if (state) user.state = state;
    if (bio !== undefined) user.bio = bio;
    if (profileImage || avatar) user.profileImage = profileImage || avatar;

    if (location && (!city || !state)) {
      const parts = location.split(',');
      if (parts.length >= 2) {
        user.city = parts[0].trim();
        user.state = parts[1].trim();
      }
    }

    const updatedUser = await user.save();

    const userResponse = {
      _id: updatedUser._id,
      id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      role: updatedUser.role,
      avatar: updatedUser.profileImage,
      location: `${updatedUser.city}, ${updatedUser.state}`,
      city: updatedUser.city,
      state: updatedUser.state,
      bio: updatedUser.bio,
      rating: updatedUser.rating,
      reviewCount: updatedUser.reviewCount,
      verified: updatedUser.verified,
      memberSince: updatedUser.createdAt,
    };

    return res
      .status(200)
      .json(new ApiResponse(200, { user: userResponse }, 'Profile updated successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Upload profile photo
// @route   POST /api/users/profile/image
// @access  Private
const uploadProfileImage = async (req, res, next) => {
  try {
    if (!req.file) {
      throw new ApiError(400, 'Please select an image file to upload');
    }

    const uploadedUrls = await imageService.uploadImages([req.file], req);
    if (uploadedUrls.length === 0) {
      throw new ApiError(500, 'Failed to process image upload');
    }

    const user = await User.findById(req.user._id);
    user.profileImage = uploadedUrls[0];
    await user.save();

    return res
      .status(200)
      .json(new ApiResponse(200, { profileImage: user.profileImage }, 'Avatar updated successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Get public seller profile and active advertisements
// @route   GET /api/users/:id/public
// @access  Public
const getPublicSellerProfile = async (req, res, next) => {
  try {
    const seller = await User.findById(req.params.id).select(
      'name profileImage rating reviewCount verified city state bio createdAt'
    );

    if (!seller) {
      throw new ApiError(404, 'Seller profile not found');
    }

    // Fetch seller's active advertisements
    const activeListings = await Listing.find({
      userId: seller._id,
      status: 'active',
    })
      .sort({ createdAt: -1 })
      .limit(10);

    const publicData = {
      _id: seller._id,
      id: seller._id,
      name: seller.name,
      avatar: seller.profileImage,
      rating: seller.rating,
      reviewCount: seller.reviewCount,
      verified: seller.verified,
      location: `${seller.city}, ${seller.state}`,
      memberSince: seller.createdAt,
      bio: seller.bio,
      responseRate: '98%',
      responseTime: 'Under 30 mins',
      activeListings,
    };

    return res.status(200).json(new ApiResponse(200, { seller: publicData }));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile,
  uploadProfileImage,
  getPublicSellerProfile,
};
