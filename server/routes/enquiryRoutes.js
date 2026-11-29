const express = require('express');
const router = express.Router();
const {
  sendEnquiry,
  getEnquiries,
  respondToEnquiry,
  updateEnquiryStatus,
} = require('../controllers/enquiryController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getEnquiries);
router.get('/received', protect, getEnquiries);
router.get('/sent', protect, getEnquiries);
router.post('/', protect, sendEnquiry);
router.patch('/:id/respond', protect, respondToEnquiry);
router.patch('/:id/status', protect, updateEnquiryStatus);

module.exports = router;
