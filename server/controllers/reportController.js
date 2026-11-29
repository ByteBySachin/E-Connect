const Report = require('../models/Report');
const Listing = require('../models/Listing');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

// @desc    Report an advertisement
// @route   POST /api/reports
// @access  Private
const createReport = async (req, res, next) => {
  try {
    const { listingId, reason, description } = req.body;

    if (!listingId || !reason) {
      throw new ApiError(400, 'Listing ID and report reason are required');
    }

    const listing = await Listing.findById(listingId);
    if (!listing) {
      throw new ApiError(404, 'Advertisement listing not found');
    }

    const report = await Report.create({
      listingId,
      reportedBy: req.user._id,
      reason,
      description: description || '',
      status: 'pending',
    });

    return res.status(201).json(new ApiResponse(201, report, 'Report received by moderation team'));
  } catch (error) {
    next(error);
  }
};

module.exports = { createReport };
