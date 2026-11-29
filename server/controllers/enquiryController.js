const Enquiry = require('../models/Enquiry');
const Listing = require('../models/Listing');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

// Helper to format enquiry for frontend consumption
const formatEnquiry = (enq, currentUserId) => {
  const e = enq.toObject ? enq.toObject() : enq;
  const isSent = e.buyerId?._id?.toString() === currentUserId?.toString();

  return {
    _id: e._id,
    id: e._id,
    productId: e.listingId?._id || e.listingId,
    productTitle: e.listingId?.title || 'Classified Product',
    productPrice: e.listingId?.price || 0,
    productImage: e.listingId?.images?.[0] || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80',
    type: isSent ? 'sent' : 'received',
    buyer: {
      id: e.buyerId?._id || e.buyerId,
      name: e.buyerId?.name || 'Buyer',
      email: e.buyerId?.email || '',
      phone: e.buyerId?.phone || '',
      avatar: e.buyerId?.profileImage,
    },
    seller: {
      id: e.sellerId?._id || e.sellerId,
      name: e.sellerId?.name || 'Seller',
      email: e.sellerId?.email || '',
      phone: e.sellerId?.phone || '',
      avatar: e.sellerId?.profileImage,
    },
    message: e.message,
    status: e.status,
    response: e.responseMessage,
    createdAt: e.createdAt,
    respondedAt: e.respondedAt,
  };
};

// @desc    Send new enquiry on a listing
// @route   POST /api/enquiries
// @access  Private
const sendEnquiry = async (req, res, next) => {
  try {
    const { listingId, productId, message } = req.body;
    const targetListingId = listingId || productId;

    if (!targetListingId || !message) {
      throw new ApiError(400, 'Listing ID and enquiry message are required');
    }

    const listing = await Listing.findById(targetListingId);
    if (!listing) {
      throw new ApiError(404, 'Advertisement not found');
    }

    // Prevent enquiry to one's own listing
    if (listing.userId.equals(req.user._id)) {
      throw new ApiError(400, 'You cannot send an enquiry on your own advertisement');
    }

    const enquiry = await Enquiry.create({
      listingId: listing._id,
      buyerId: req.user._id,
      sellerId: listing.userId,
      message: message.trim(),
      status: 'pending',
    });

    const populated = await Enquiry.findById(enquiry._id)
      .populate('listingId', 'title price images')
      .populate('buyerId', 'name email phone profileImage')
      .populate('sellerId', 'name email phone profileImage');

    return res.status(201).json(new ApiResponse(201, formatEnquiry(populated, req.user._id), 'Enquiry delivered to seller successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Get enquiries (all, received, or sent)
// @route   GET /api/enquiries, GET /api/enquiries/received, GET /api/enquiries/sent
// @access  Private
const getEnquiries = async (req, res, next) => {
  try {
    const { filterType } = req.query;
    let query = {};

    if (filterType === 'received' || req.path.includes('/received')) {
      query.sellerId = req.user._id;
    } else if (filterType === 'sent' || req.path.includes('/sent')) {
      query.buyerId = req.user._id;
    } else {
      query.$or = [{ sellerId: req.user._id }, { buyerId: req.user._id }];
    }

    const rawEnquiries = await Enquiry.find(query)
      .populate('listingId', 'title price images')
      .populate('buyerId', 'name email phone profileImage')
      .populate('sellerId', 'name email phone profileImage')
      .sort({ createdAt: -1 });

    const formatted = rawEnquiries.map((e) => formatEnquiry(e, req.user._id));

    return res.status(200).json(new ApiResponse(200, formatted));
  } catch (error) {
    next(error);
  }
};

// @desc    Respond to an enquiry
// @route   PATCH /api/enquiries/:id/respond
// @access  Private
const respondToEnquiry = async (req, res, next) => {
  try {
    const { response, responseMessage } = req.body;
    const reply = response || responseMessage;

    if (!reply || !reply.trim()) {
      throw new ApiError(400, 'Please provide a response message');
    }

    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      throw new ApiError(404, 'Enquiry not found');
    }

    // Only seller of the enquiry can respond
    if (!enquiry.sellerId.equals(req.user._id) && req.user.role !== 'admin') {
      throw new ApiError(403, 'You are not authorized to respond to this enquiry');
    }

    enquiry.responseMessage = reply.trim();
    enquiry.status = 'responded';
    enquiry.respondedAt = new Date();
    await enquiry.save();

    const populated = await Enquiry.findById(enquiry._id)
      .populate('listingId', 'title price images')
      .populate('buyerId', 'name email phone profileImage')
      .populate('sellerId', 'name email phone profileImage');

    return res.status(200).json(new ApiResponse(200, formatEnquiry(populated, req.user._id), 'Response submitted successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Update enquiry status (e.g. mark closed)
// @route   PATCH /api/enquiries/:id/status
// @access  Private
const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['pending', 'responded', 'closed'].includes(status)) {
      throw new ApiError(400, 'Invalid status value');
    }

    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) throw new ApiError(404, 'Enquiry not found');

    if (!enquiry.sellerId.equals(req.user._id) && !enquiry.buyerId.equals(req.user._id) && req.user.role !== 'admin') {
      throw new ApiError(403, 'Not authorized');
    }

    enquiry.status = status;
    await enquiry.save();

    return res.status(200).json(new ApiResponse(200, { status: enquiry.status }, `Enquiry status updated to ${status}`));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendEnquiry,
  getEnquiries,
  respondToEnquiry,
  updateEnquiryStatus,
};
