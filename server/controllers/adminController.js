const User = require('../models/User');
const Listing = require('../models/Listing');
const Category = require('../models/Category');
const Report = require('../models/Report');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');

// @desc    Get admin dashboard metrics & stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getAdminDashboard = async (req, res, next) => {
  try {
    const [totalUsers, totalListings, activeListings, pendingReports] = await Promise.all([
      User.countDocuments(),
      Listing.countDocuments(),
      Listing.countDocuments({ status: 'active' }),
      Report.countDocuments({ status: { $ne: 'resolved' } }),
    ]);

    const recentReports = await Report.find()
      .populate('listingId', 'title price')
      .populate('reportedBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    const stats = {
      totalUsers,
      totalListings,
      activeListings,
      pendingReports,
      recentReports: recentReports.map((r) => ({
        id: r._id,
        listingTitle: r.listingId?.title || 'Unknown Ad',
        reportedBy: r.reportedBy?.email || 'User',
        reason: r.reason,
        status: r.status,
        date: r.createdAt,
      })),
    };

    return res.status(200).json(new ApiResponse(200, { stats }));
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users for admin table
// @route   GET /api/admin/users
// @access  Private/Admin
const getAdminUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    const formatted = users.map((u) => ({
      _id: u._id,
      id: u._id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      role: u.role,
      avatar: u.profileImage,
      location: `${u.city}, ${u.state}`,
      memberSince: u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '2023',
      isActive: u.isActive,
    }));

    return res.status(200).json(new ApiResponse(200, { users: formatted }));
  } catch (error) {
    next(error);
  }
};

// @desc    Activate / Deactivate user account
// @route   PATCH /api/admin/users/:id/status
// @access  Private/Admin
const updateUserStatus = async (req, res, next) => {
  try {
    const { isActive, role } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) throw new ApiError(404, 'User not found');

    if (isActive !== undefined) user.isActive = isActive;
    if (role && ['user', 'admin'].includes(role)) user.role = role;

    await user.save();
    return res.status(200).json(new ApiResponse(200, { user }, 'User status updated'));
  } catch (error) {
    next(error);
  }
};

// @desc    Get all listings for admin moderation
// @route   GET /api/admin/listings
// @access  Private/Admin
const getAdminListings = async (req, res, next) => {
  try {
    const listings = await Listing.find()
      .populate('userId', 'name email')
      .populate('category', 'name')
      .sort({ createdAt: -1 });

    const formatted = listings.map((l) => ({
      _id: l._id,
      id: l._id,
      title: l.title,
      price: l.price,
      category: l.categoryName || l.category?.name,
      seller: {
        id: l.userId?._id,
        name: l.userId?.name || 'Seller',
      },
      status: l.status,
      featured: l.featured,
      images: l.images,
      createdAt: l.createdAt,
    }));

    return res.status(200).json(new ApiResponse(200, { listings: formatted }));
  } catch (error) {
    next(error);
  }
};

// @desc    Admin update listing status or toggle featured
// @route   PATCH /api/admin/listings/:id/status
// @access  Private/Admin
const updateAdminListingStatus = async (req, res, next) => {
  try {
    const { status, featured } = req.body;
    const listing = await Listing.findById(req.params.id);
    if (!listing) throw new ApiError(404, 'Listing not found');

    if (status) listing.status = status;
    if (featured !== undefined) listing.featured = featured;

    await listing.save();
    return res.status(200).json(new ApiResponse(200, { listing }, 'Listing moderation updated'));
  } catch (error) {
    next(error);
  }
};

// @desc    Get all safety reports
// @route   GET /api/admin/reports
// @access  Private/Admin
const getAdminReports = async (req, res, next) => {
  try {
    const reports = await Report.find()
      .populate('listingId', 'title price')
      .populate('reportedBy', 'name email')
      .sort({ createdAt: -1 });

    const formatted = reports.map((r) => ({
      _id: r._id,
      id: r._id,
      listingId: r.listingId?._id,
      listingTitle: r.listingId?.title || 'Unknown Listing',
      reportedBy: r.reportedBy?.email || 'Member',
      reason: r.reason,
      description: r.description,
      status: r.status,
      notes: r.notes,
      date: r.createdAt,
    }));

    return res.status(200).json(new ApiResponse(200, { reports: formatted }));
  } catch (error) {
    next(error);
  }
};

// @desc    Update report status (e.g. resolve)
// @route   PATCH /api/admin/reports/:id/status
// @access  Private/Admin
const updateReportStatus = async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    const report = await Report.findById(req.params.id);
    if (!report) throw new ApiError(404, 'Report not found');

    if (status) report.status = status;
    if (notes) report.notes = notes;

    await report.save();
    return res.status(200).json(new ApiResponse(200, { report }, 'Report status updated'));
  } catch (error) {
    next(error);
  }
};

// @desc    Admin Category CRUD
// @route   POST /api/admin/categories, PUT /api/admin/categories/:id, DELETE /api/admin/categories/:id
// @access  Private/Admin
const createCategory = async (req, res, next) => {
  try {
    const { name, slug, description, icon, specFields } = req.body;
    const cat = await Category.create({
      name,
      slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
      description,
      icon: icon || 'Grid',
      specFields: specFields || [],
    });
    return res.status(201).json(new ApiResponse(201, cat, 'Category created'));
  } catch (error) {
    next(error);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cat) throw new ApiError(404, 'Category not found');
    return res.status(200).json(new ApiResponse(200, cat, 'Category updated'));
  } catch (error) {
    next(error);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    return res.status(200).json(new ApiResponse(200, null, 'Category deleted'));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAdminDashboard,
  getAdminUsers,
  updateUserStatus,
  getAdminListings,
  updateAdminListingStatus,
  getAdminReports,
  updateReportStatus,
  createCategory,
  updateCategory,
  deleteCategory,
};
