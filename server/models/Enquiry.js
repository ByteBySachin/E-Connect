const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    listingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Listing',
      required: true,
      index: true,
    },
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    message: {
      type: String,
      required: [true, 'Enquiry message is required'],
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
    },
    status: {
      type: String,
      enum: ['pending', 'responded', 'closed'],
      default: 'pending',
      index: true,
    },
    responseMessage: {
      type: String,
      default: null,
      trim: true,
      maxlength: [1000, 'Response message cannot exceed 1000 characters'],
    },
    respondedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for buyer and seller lookup
enquirySchema.index({ sellerId: 1, createdAt: -1 });
enquirySchema.index({ buyerId: 1, createdAt: -1 });

module.exports = mongoose.model('Enquiry', enquirySchema);
