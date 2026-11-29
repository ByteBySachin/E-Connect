const Favorite = require('../models/Favorite');
const Listing = require('../models/Listing');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

// @desc    Get all favorites of logged-in user
// @route   GET /api/favorites
// @access  Private
const getFavorites = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ userId: req.user._id })
      .populate({
        path: 'listingId',
        populate: [
          { path: 'userId', select: 'name email phone profileImage rating reviewCount verified city state' },
          { path: 'category', select: 'name slug icon' },
        ],
      })
      .sort({ createdAt: -1 });

    // Filter out deleted listings gracefully
    const validListings = favorites
      .filter((fav) => fav.listingId != null)
      .map((fav) => {
        const l = fav.listingId.toObject();
        return {
          ...l,
          id: l._id,
          favoriteId: fav._id,
          seller: l.userId ? {
            id: l.userId._id,
            name: l.userId.name,
            avatar: l.userId.profileImage,
            rating: l.userId.rating || 5.0,
            reviewCount: l.userId.reviewCount || 0,
            verified: l.userId.verified || true,
            location: `${l.userId.city || 'Austin'}, ${l.userId.state || 'TX'}`,
          } : null,
        };
      });

    return res.status(200).json(new ApiResponse(200, { favorites: validListings }));
  } catch (error) {
    next(error);
  }
};

// @desc    Add a listing to favorites
// @route   POST /api/favorites/:listingId
// @access  Private
const addFavorite = async (req, res, next) => {
  try {
    const { listingId } = req.params;

    const listing = await Listing.findById(listingId);
    if (!listing) {
      throw new ApiError(404, 'Advertisement listing not found');
    }

    // Check if already favorited (prevent duplicates)
    const existing = await Favorite.findOne({ userId: req.user._id, listingId });
    if (existing) {
      return res.status(200).json(new ApiResponse(200, null, 'Listing is already in your favorites'));
    }

    const fav = await Favorite.create({
      userId: req.user._id,
      listingId,
    });

    return res.status(201).json(new ApiResponse(201, fav, 'Advertisement added to favorites'));
  } catch (error) {
    next(error);
  }
};

// @desc    Remove a listing from favorites
// @route   DELETE /api/favorites/:listingId
// @access  Private
const removeFavorite = async (req, res, next) => {
  try {
    const { listingId } = req.params;

    await Favorite.findOneAndDelete({
      userId: req.user._id,
      listingId,
    });

    return res.status(200).json(new ApiResponse(200, null, 'Removed from favorites'));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFavorites,
  addFavorite,
  removeFavorite,
};
