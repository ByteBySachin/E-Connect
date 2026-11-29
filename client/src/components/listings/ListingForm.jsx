import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  Plus,
  Trash2,
  Eye,
  CheckCircle,
  HelpCircle,
  Layers,
} from 'lucide-react';

import { listingService } from '../../services/listingService';
import { getCategories } from '../../services/categoryService';
import { CATEGORIES as FALLBACK_CATEGORIES } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import Modal from '../common/Modal';

export default function ListingForm({ initialData = null, isEditing = false }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);

  // Load categories from backend on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategories();
        const list = Array.isArray(res) ? res : res?.categories || [];
        if (list.length > 0) setCategories(list);
      } catch (err) {
        console.warn('Failed to load categories:', err.message);
      }
    };
    fetchCategories();
  }, []);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Mobiles',
    subcategory: '',
    price: '',
    condition: 'Used - Excellent',
    city: 'Austin',
    state: 'Texas',
    description: '',
    images: [
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80',
    ],
    specifications: {},
  });

  const [newImageUrl, setNewImageUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  // Populate data when editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        category: initialData.category || 'Mobiles',
        subcategory: initialData.subcategory || '',
        price: initialData.price || '',
        condition: initialData.condition || 'Used - Excellent',
        city: initialData.city || 'Austin',
        state: initialData.state || 'Texas',
        description: initialData.description || '',
        images: initialData.images || [],
        specifications: initialData.specifications || {},
      });
    }
  }, [initialData]);

  // Find dynamic spec fields based on chosen category
  // Find dynamic spec fields based on chosen category
  const selectedCategoryMeta = categories.find(
    (c) => (c.name || '').toLowerCase() === (formData.category || '').toLowerCase()
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSpecChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      specifications: {
        ...prev.specifications,
        [key]: value,
      },
    }));
  };

  const handleAddImage = (e) => {
    e.preventDefault();
    if (!newImageUrl.trim()) return;
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, newImageUrl.trim()],
    }));
    setNewImageUrl('');
    toast.success('Image added to gallery');
  };

  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      toast.loading('Uploading photo(s)...', { id: 'upload-toast' });
      const uploaded = await listingService.uploadImages(files);
      if (uploaded && uploaded.length > 0) {
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, ...uploaded],
        }));
        toast.success(`${uploaded.length} photo(s) uploaded successfully!`, { id: 'upload-toast' });
      }
    } catch (err) {
      toast.error('Upload failed: ' + err.message, { id: 'upload-toast' });
    }
  };

  const handleRemoveImage = (index) => {
    if (formData.images.length <= 1) {
      toast.error('Listing must have at least one product photo.');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error('Product title is required');
      return;
    }
    if (!formData.price || Number(formData.price) <= 0) {
      toast.error('Please enter a valid price');
      return;
    }
    if (!formData.description.trim()) {
      toast.error('Please provide a product description');
      return;
    }

    setSubmitting(true);
    try {
      if (isEditing && initialData?.id) {
        await listingService.updateListing(initialData.id, formData);
        toast.success('Advertisement updated successfully!');
        navigate(`/listings/${initialData.id}`);
      } else {
        const created = await listingService.createListing(formData);
        toast.success('Advertisement published live on MarketConnect!');
        navigate(`/listings/${created.id}`);
      }
    } catch (err) {
      toast.error(err.message || 'Failed to submit listing');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Step 1: Basic Information */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-5">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center space-x-2">
          <Layers className="w-4 h-4 text-primary-600" />
          <span>Product Overview</span>
        </h3>

        {/* Title */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Advertisement Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="e.g. Apple iPhone 15 Pro Max - 256GB Natural Titanium (Unlocked)"
            required
            className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
          />
        </div>

        {/* Category & Subcategory */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white cursor-pointer"
            >
              {categories.map((c) => (
                <option key={c.id || c._id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Subcategory
            </label>
            <input
              type="text"
              name="subcategory"
              value={formData.subcategory}
              onChange={handleInputChange}
              placeholder="e.g. Smartphones, Laptops, SUVs"
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Price & Condition */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Price (USD $) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="e.g. 950"
              min="0"
              required
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Condition *
            </label>
            <select
              name="condition"
              value={formData.condition}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white cursor-pointer"
            >
              <option value="Brand New">Brand New (Sealed)</option>
              <option value="Like New">Like New (Mint Condition)</option>
              <option value="Used - Excellent">Used - Excellent</option>
              <option value="Used - Good">Used - Good</option>
              <option value="Used - Fair">Used - Fair</option>
              <option value="N/A">N/A (For Services)</option>
            </select>
          </div>
        </div>

        {/* Location: City & State */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              City *
            </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="e.g. Austin"
              required
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              State / Region *
            </label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              placeholder="e.g. Texas"
              required
              className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Full Description *
          </label>
          <textarea
            name="description"
            rows="5"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Describe condition, accessories included, reason for selling, warranty, pickup/shipping terms..."
            required
            className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white leading-relaxed"
          />
        </div>
      </div>

      {/* Step 2: Dynamic Category Specifications */}
      {selectedCategoryMeta && selectedCategoryMeta.specFields && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              {formData.category} Specifications
            </h3>
            <p className="text-xs text-slate-500">
              Providing detailed specifications enables buyers to compare your advertisement side-by-side with others!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {selectedCategoryMeta.specFields.map((field) => (
              <div key={field.key}>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {field.label}
                </label>
                {field.type === 'select' ? (
                  <select
                    value={formData.specifications[field.key] || ''}
                    onChange={(e) => handleSpecChange(field.key, e.target.value)}
                    className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
                  >
                    <option value="">Select {field.label}</option>
                    {(field.options || []).map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={formData.specifications[field.key] || ''}
                    onChange={(e) => handleSpecChange(field.key, e.target.value)}
                    placeholder={field.placeholder || ''}
                    className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Image Gallery Upload */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-5">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center space-x-2">
          <Upload className="w-4 h-4 text-primary-600" />
          <span>Product Photography</span>
        </h3>

        {/* Existing Image Previews */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {formData.images.map((img, idx) => (
            <div
              key={idx}
              className="relative aspect-4/3 rounded-xl overflow-hidden border border-slate-200 group bg-slate-100 shadow-xs"
            >
              <img src={img} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => handleRemoveImage(idx)}
                className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                title="Remove image"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              {idx === 0 && (
                <span className="absolute bottom-2 left-2 px-2 py-0.5 text-[9px] font-extrabold uppercase bg-slate-900/80 backdrop-blur-md text-white rounded-md">
                  Cover Photo
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Add Image URL or File Upload */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2">
          <label className="inline-flex items-center justify-center space-x-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-primary-700 text-xs font-semibold rounded-xl border border-blue-200 cursor-pointer transition-colors shrink-0">
            <Upload className="w-4 h-4" />
            <span>Upload From Device</span>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
          <div className="flex-1 flex items-center gap-2">
            <input
              type="url"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="Or paste image URL (Unsplash, etc.)"
              className="flex-1 px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary-500 focus:bg-white"
            />
            <button
              type="button"
              onClick={handleAddImage}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl transition-colors shrink-0"
            >
              Add URL
            </button>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end space-x-4 pt-4">
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          className="inline-flex items-center space-x-2 px-5 py-3 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl transition-colors"
        >
          <Eye className="w-4 h-4" />
          <span>Preview Listing</span>
        </button>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center space-x-2 px-8 py-3 bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white font-bold text-sm rounded-xl shadow-md shadow-blue-500/20 transition-all disabled:opacity-50"
        >
          <span>{isEditing ? 'Save Changes' : 'Publish Advertisement'}</span>
        </button>
      </div>

      {/* Preview Listing Modal */}
      <Modal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Advertisement Preview"
        maxWidth="max-w-3xl"
      >
        <div className="space-y-4">
          <div className="w-full h-64 rounded-xl overflow-hidden bg-slate-100">
            <img
              src={formData.images[0] || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80'}
              alt={formData.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
              {formData.category}
            </span>
            <span className="text-2xl font-black text-slate-900">${formData.price || '0'}</span>
          </div>
          <h2 className="text-lg font-bold text-slate-900">{formData.title || 'Untitled Listing'}</h2>
          <p className="text-xs text-slate-500">{formData.city}, {formData.state}</p>
          <p className="text-sm text-slate-700 whitespace-pre-line border-t border-slate-100 pt-3">
            {formData.description || 'No description provided.'}
          </p>
        </div>
      </Modal>
    </form>
  );
}
