const Listing = require('../models/Listing');
const Category = require('../models/Category');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const ApiResponse = require('../utils/ApiResponse');
const imageService = require('../services/imageService');

// Helper to format listing with seller info matching existing frontend shape
const formatListingOutput = (listing) => {
  const l = listing.toObject ? listing.toObject() : listing;
  const seller = l.userId;

  let sellerObj = {
    id: 'unknown-seller',
    name: 'Verified Seller',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    email: 'seller@marketconnect.test',
    phone: '+1 (512) 555-0198',
    location: l.location,
    rating: 4.9,
    reviewCount: 20,
    verified: true,
    responseRate: '98%',
    responseTime: 'Under 15 mins',
  };

  if (seller && typeof seller === 'object' && seller.name) {
    sellerObj = {
      id: seller._id || seller.id,
      name: seller.name,
      avatar: seller.profileImage || sellerObj.avatar,
      email: seller.email,
      phone: seller.phone || sellerObj.phone,
      location: `${seller.city || 'Austin'}, ${seller.state || 'TX'}`,
      rating: seller.rating || 4.9,
      reviewCount: seller.reviewCount || 20,
      verified: seller.verified !== undefined ? seller.verified : true,
      memberSince: seller.createdAt ? new Date(seller.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '2023',
      responseRate: '99%',
      responseTime: 'Under 15 mins',
    };
  }

  // Convert specifications Map to plain object if needed
  let specs = {};
  if (l.specifications) {
    if (l.specifications instanceof Map) {
      specs = Object.fromEntries(l.specifications);
    } else if (typeof l.specifications === 'object') {
      specs = l.specifications;
    }
  }

  return {
    ...l,
    id: l._id,
    specifications: specs,
    seller: sellerObj,
  };
};

// @desc    Get all active listings with filters, search, sorting & pagination
// @route   GET /api/listings OR GET /api/listings/search
// @access  Public
const getListings = async (req, res, next) => {
  try {
    const {
      keyword,
      search,
      category,
      subcategory,
      condition,
      minPrice,
      maxPrice,
      location,
      city,
      state,
      datePosted,
      sort,
      sortBy,
      page = 1,
      limit = 12,
    } = req.query;

    const queryFilter = { status: 'active' };

    // 1. Keyword search (checks title, description, category, location)
    const searchTerm = (keyword || search || '').trim();
    if (searchTerm) {
      queryFilter.$or = [
        { title: { $regex: searchTerm, $options: 'i' } },
        { description: { $regex: searchTerm, $options: 'i' } },
        { categoryName: { $regex: searchTerm, $options: 'i' } },
        { location: { $regex: searchTerm, $options: 'i' } },
      ];
    }

    // 2. Category filter
    if (category && category !== 'all' && category !== 'All Categories') {
      queryFilter.categoryName = { $regex: new RegExp(`^${category}$`, 'i') };
    }

    // 3. Subcategory filter
    if (subcategory) {
      queryFilter.subcategory = { $regex: new RegExp(`^${subcategory}$`, 'i') };
    }

    // 4. Product condition filter (supports single or array)
    if (condition) {
      const conditions = Array.isArray(condition) ? condition : [condition];
      if (conditions.length > 0) {
        queryFilter.condition = { $in: conditions };
      }
    }

    // 5. Price range filter
    if (minPrice !== undefined && minPrice !== '') {
      queryFilter.price = { ...queryFilter.price, $gte: Number(minPrice) };
    }
    if (maxPrice !== undefined && maxPrice !== '') {
      queryFilter.price = { ...queryFilter.price, $lte: Number(maxPrice) };
    }

    // 6. Location filter
    const locTerm = (location || city || '').trim();
    if (locTerm && locTerm !== 'all' && locTerm !== 'All Locations') {
      queryFilter.$and = queryFilter.$and || [];
      queryFilter.$and.push({
        $or: [
          { location: { $regex: locTerm, $options: 'i' } },
          { city: { $regex: locTerm, $options: 'i' } },
          { state: { $regex: locTerm, $options: 'i' } },
        ],
      });
    }

    // 7. Date posted filter
    if (datePosted) {
      const now = new Date();
      let cutoff;
      if (datePosted === '24h') cutoff = new Date(now - 24 * 60 * 60 * 1000);
      else if (datePosted === '7d') cutoff = new Date(now - 7 * 24 * 60 * 60 * 1000);
      else if (datePosted === '30d') cutoff = new Date(now - 30 * 24 * 60 * 60 * 1000);

      if (cutoff) {
        queryFilter.createdAt = { $gte: cutoff };
      }
    }

    // 8. Sorting
    const sortField = sortBy || sort || 'newest';
    let sortOptions = { createdAt: -1 };
    if (sortField === 'price_asc') sortOptions = { price: 1 };
    else if (sortField === 'price_desc') sortOptions = { price: -1 };
    else if (sortField === 'popular') sortOptions = { views: -1 };
    else if (sortField === 'newest') sortOptions = { createdAt: -1 };

    // 9. Pagination
    const pageNum = parseInt(page, 10) || 1;
    const pageSize = parseInt(limit, 10) || 12;
    const skip = (pageNum - 1) * pageSize;

    const total = await Listing.countDocuments(queryFilter);
    const rawListings = await Listing.find(queryFilter)
      .populate('userId', 'name email phone profileImage city state rating reviewCount verified createdAt')
      .populate('category', 'name slug icon')
      .sort(sortOptions)
      .skip(skip)
      .limit(pageSize);

    const formattedListings = rawListings.map(formatListingOutput);

    return res.status(200).json(
      new ApiResponse(200, {
        total,
        page: pageNum,
        pageSize,
        totalPages: Math.ceil(total / pageSize) || 1,
        listings: formattedListings,
      })
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Get single listing details
// @route   GET /api/listings/:id
// @access  Public
const getListingById = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate('userId', 'name email phone profileImage city state bio rating reviewCount verified createdAt')
      .populate('category', 'name slug icon specFields');

    if (!listing) {
      throw new ApiError(404, 'Advertisement listing not found');
    }

    // Increment view count asynchronously
    listing.views = (listing.views || 0) + 1;
    await listing.save();

    return res.status(200).json(new ApiResponse(200, formatListingOutput(listing)));
  } catch (error) {
    next(error);
  }
};

// @desc    Create new listing
// @route   POST /api/listings
// @access  Private
const createListing = async (req, res, next) => {
  try {
    const {
      title,
      category,
      categoryName,
      subcategory,
      price,
      condition,
      city,
      state,
      location,
      description,
      images,
      specifications,
    } = req.body;

    if (!title || !price || !description) {
      throw new ApiError(400, 'Title, price, and description are required fields');
    }

    // Resolve Category ID and Category Name
    let resolvedCategory = null;
    const catSearch = categoryName || category;
    if (catSearch) {
      resolvedCategory = await Category.findOne({
        $or: [{ name: new RegExp(`^${catSearch}$`, 'i') }, { slug: catSearch.toLowerCase() }],
      });
    }

    if (!resolvedCategory) {
      resolvedCategory = await Category.findOne(); // Fallback to first available category
    }

    const locString = location || `${city || req.user.city || 'Austin'}, ${state || req.user.state || 'TX'}`;

    const newListing = await Listing.create({
      userId: req.user._id,
      title: title.trim(),
      description: description.trim(),
      category: resolvedCategory._id,
      categoryName: resolvedCategory.name,
      subcategory: subcategory || 'General',
      price: Number(price),
      condition: condition || 'Used - Excellent',
      images: images && images.length > 0 ? images : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80'],
      location: locString,
      city: city || req.user.city || 'Austin',
      state: state || req.user.state || 'Texas',
      specifications: specifications || {},
      status: 'active',
      views: 1,
    });

    const populated = await Listing.findById(newListing._id)
      .populate('userId', 'name email phone profileImage city state rating reviewCount verified createdAt')
      .populate('category', 'name slug icon');

    return res.status(201).json(new ApiResponse(201, formatListingOutput(populated), 'Advertisement published successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Update listing
// @route   PUT /api/listings/:id
// @access  Private
const updateListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      throw new ApiError(404, 'Advertisement listing not found');
    }

    // Ownership check (or admin)
    if (!listing.userId.equals(req.user._id) && req.user.role !== 'admin') {
      throw new ApiError(403, 'You are not authorized to update this listing');
    }

    const {
      title,
      price,
      condition,
      city,
      state,
      location,
      description,
      images,
      specifications,
      status,
      subcategory,
      featured,
    } = req.body;

    if (title) listing.title = title.trim();
    if (price !== undefined) listing.price = Number(price);
    if (condition) listing.condition = condition;
    if (city) listing.city = city;
    if (state) listing.state = state;
    if (location) listing.location = location;
    if (description) listing.description = description.trim();
    if (images) listing.images = images;
    if (specifications) listing.specifications = specifications;
    if (status) listing.status = status;
    if (subcategory) listing.subcategory = subcategory;
    if (featured !== undefined && req.user.role === 'admin') listing.featured = featured;

    await listing.save();

    const populated = await Listing.findById(listing._id)
      .populate('userId', 'name email phone profileImage city state rating reviewCount verified createdAt')
      .populate('category', 'name slug icon');

    return res.status(200).json(new ApiResponse(200, formatListingOutput(populated), 'Advertisement updated successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Delete listing
// @route   DELETE /api/listings/:id
// @access  Private
const deleteListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      throw new ApiError(404, 'Advertisement listing not found');
    }

    // Ownership check (or admin)
    if (!listing.userId.equals(req.user._id) && req.user.role !== 'admin') {
      throw new ApiError(403, 'You are not authorized to delete this listing');
    }

    await Listing.findByIdAndDelete(req.params.id);

    return res.status(200).json(new ApiResponse(200, null, 'Advertisement deleted successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user's listings
// @route   GET /api/listings/my-listings
// @access  Private
const getMyListings = async (req, res, next) => {
  try {
    const listings = await Listing.find({ userId: req.user._id })
      .populate('category', 'name slug icon')
      .sort({ createdAt: -1 });

    const formatted = listings.map((l) => formatListingOutput({ ...l.toObject(), userId: req.user }));

    return res.status(200).json(new ApiResponse(200, { listings: formatted }));
  } catch (error) {
    next(error);
  }
};

// @desc    Update listing status (e.g. active <-> sold)
// @route   PATCH /api/listings/:id/status
// @access  Private
const updateListingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['active', 'sold', 'inactive', 'rejected'].includes(status)) {
      throw new ApiError(400, 'Invalid status value');
    }

    const listing = await Listing.findById(req.params.id);
    if (!listing) throw new ApiError(404, 'Listing not found');

    if (!listing.userId.equals(req.user._id) && req.user.role !== 'admin') {
      throw new ApiError(403, 'Not authorized to change status of this listing');
    }

    listing.status = status;
    await listing.save();

    return res.status(200).json(new ApiResponse(200, { status: listing.status }, `Listing marked as ${status}`));
  } catch (error) {
    next(error);
  }
};

// @desc    Upload multiple listing images
// @route   POST /api/listings/upload-images
// @access  Private
const uploadListingImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      throw new ApiError(400, 'Please select at least one image file');
    }

    const urls = await imageService.uploadImages(req.files, req);
    return res.status(200).json(new ApiResponse(200, { urls }, 'Images uploaded successfully'));
  } catch (error) {
    next(error);
  }
};

// @desc    Compare 2 to 4 products side-by-side
// @route   POST /api/listings/compare
// @access  Public
const compareListings = async (req, res, next) => {
  try {
    const { listingIds } = req.body;

    if (!listingIds || !Array.isArray(listingIds)) {
      throw new ApiError(400, 'Please provide an array of listing IDs to compare');
    }

    if (listingIds.length < 2 || listingIds.length > 4) {
      throw new ApiError(400, 'You must select between 2 and 4 products for side-by-side comparison');
    }

    // Validate IDs
    const validIds = listingIds.filter((id) => id && id.match(/^[0-9a-fA-F]{24}$/));

    const listings = await Listing.find({
      _id: { $in: validIds.length > 0 ? validIds : listingIds },
      status: 'active',
    })
      .populate('userId', 'name email phone profileImage city state rating reviewCount verified createdAt')
      .populate('category', 'name slug icon specFields');

    const formattedListings = listings.map(formatListingOutput);

    // Compute lowest price metadata for the client
    const lowestPrice = formattedListings.length > 0 ? Math.min(...formattedListings.map((p) => p.price)) : 0;

    return res.status(200).json(
      new ApiResponse(200, {
        products: formattedListings,
        comparedCount: formattedListings.length,
        lowestPrice,
      }, 'Comparison matrix prepared successfully')
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Get similar listings in category
// @route   GET /api/listings/:id/similar
// @access  Public
const getSimilarListings = async (req, res, next) => {
  try {
    const current = await Listing.findById(req.params.id);
    if (!current) throw new ApiError(404, 'Listing not found');

    const similar = await Listing.find({
      category: current.category,
      _id: { $ne: current._id },
      status: 'active',
    })
      .populate('userId', 'name email phone profileImage city state rating reviewCount verified createdAt')
      .limit(4);

    return res.status(200).json(new ApiResponse(200, { similar: similar.map(formatListingOutput) }));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
  getMyListings,
  updateListingStatus,
  uploadListingImages,
  compareListings,
  getSimilarListings,
};
