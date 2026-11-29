const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide an advertisement title'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a detailed product description'],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true,
    },
    categoryName: {
      type: String,
      required: true,
      index: true,
    },
    subcategory: {
      type: String,
      default: 'General',
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Please provide an asking price'],
      min: [0, 'Price must be greater than or equal to 0'],
      index: true,
    },
    condition: {
      type: String,
      enum: ['Brand New', 'Like New', 'Used - Excellent', 'Used - Good', 'Used - Fair', 'N/A'],
      default: 'Used - Excellent',
      index: true,
    },
    images: {
      type: [String],
      validate: {
        validator: function (v) {
          return Array.isArray(v) && v.length > 0;
        },
        message: 'A listing must have at least one product image',
      },
      default: [],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    city: {
      type: String,
      required: true,
      index: true,
    },
    state: {
      type: String,
      required: true,
      index: true,
    },
    specifications: {
      type: Map,
      of: String,
      default: {},
    },
    status: {
      type: String,
      enum: ['active', 'sold', 'inactive', 'rejected'],
      default: 'active',
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Full-text search index on title and description
listingSchema.index({ title: 'text', description: 'text' });

// Compound indexes for fast discovery and sorting
listingSchema.index({ status: 1, createdAt: -1 });
listingSchema.index({ categoryName: 1, status: 1, price: 1 });
listingSchema.index({ city: 1, state: 1, status: 1 });

module.exports = mongoose.model('Listing', listingSchema);
