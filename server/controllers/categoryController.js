const Category = require('../models/Category');
const Listing = require('../models/Listing');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

// @desc    Get all active categories with listing counts
// @route   GET /api/categories
// @access  Public
const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ name: 1 });

    // Aggregate listing counts per category for live marketplace badge counts
    const counts = await Listing.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: '$categoryName', count: { $sum: 1 } } },
    ]);

    const countMap = {};
    counts.forEach((c) => {
      countMap[c._id?.toLowerCase()] = c.count;
    });

    const enrichedCategories = categories.map((cat) => {
      const obj = cat.toObject();
      obj.count = countMap[cat.name.toLowerCase()] || 0;
      return obj;
    });

    return res.status(200).json(new ApiResponse(200, { categories: enrichedCategories }));
  } catch (error) {
    next(error);
  }
};

// @desc    Get single category by slug or id
// @route   GET /api/categories/:id
// @access  Public
const getCategoryById = async (req, res, next) => {
  try {
    const isObjectId = req.params.id.match(/^[0-9a-fA-F]{24}$/);
    const query = isObjectId ? { _id: req.params.id } : { slug: req.params.id.toLowerCase() };

    const category = await Category.findOne(query);
    if (!category) {
      throw new ApiError(404, 'Category not found');
    }
    return res.status(200).json(new ApiResponse(200, { category }));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  getCategoryById,
};
