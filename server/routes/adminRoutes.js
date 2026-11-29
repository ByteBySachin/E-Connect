const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeAdmin } = require('../middleware/adminMiddleware');

// All admin routes are guarded by protect + authorizeAdmin
router.use(protect, authorizeAdmin);

router.get('/dashboard', getAdminDashboard);
router.get('/users', getAdminUsers);
router.patch('/users/:id/status', updateUserStatus);

router.get('/listings', getAdminListings);
router.patch('/listings/:id/status', updateAdminListingStatus);

router.get('/reports', getAdminReports);
router.patch('/reports/:id/status', updateReportStatus);

router.post('/categories', createCategory);
router.put('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

module.exports = router;
