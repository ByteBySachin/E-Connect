const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/listingController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public listing discovery and comparison
router.get('/', getListings);
router.get('/search', getListings);
router.post('/compare', compareListings);

// User listings routes (must be placed before /:id)
router.get('/my-listings', protect, getMyListings);
router.post('/upload-images', protect, upload.array('images', 8), uploadListingImages);

// Listing detail & similar
router.get('/:id', getListingById);
router.get('/:id/similar', getSimilarListings);

// Listing CRUD
router.post('/', protect, createListing);
router.put('/:id', protect, updateListing);
router.delete('/:id', protect, deleteListing);
router.patch('/:id/status', protect, updateListingStatus);

module.exports = router;
