import api from './api';

export const listingService = {
  // Search and discover listings with query params
  async getListings(params = {}) {
    const response = await api.get('/listings', { params });
    return response.data.data;
  },

  // Get single listing details
  async getListingById(id) {
    const response = await api.get(`/listings/${id}`);
    return response.data.data;
  },

  // Create new advertisement
  async createListing(listingData) {
    const response = await api.post('/listings', listingData);
    return response.data.data;
  },

  // Update existing advertisement
  async updateListing(id, updateData) {
    const response = await api.put(`/listings/${id}`, updateData);
    return response.data.data;
  },

  // Delete advertisement
  async deleteListing(id) {
    const response = await api.delete(`/listings/${id}`);
    return response.data;
  },

  // Get logged-in user's listings
  async getMyListings() {
    const response = await api.get('/listings/my-listings');
    return response.data.data.listings || [];
  },

  // Update status (active / sold)
  async updateStatus(id, status) {
    const response = await api.patch(`/listings/${id}/status`, { status });
    return response.data.data;
  },

  // Upload listing photos (multipart form data)
  async uploadImages(files) {
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('images', files[i]);
    }
    const response = await api.post('/listings/upload-images', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data.urls || [];
  },

  // Side-by-side product comparison (POST /api/listings/compare)
  async compareListings(listingIds) {
    const response = await api.post('/listings/compare', { listingIds });
    return response.data.data;
  },

  // Get similar listings in same category
  async getSimilarListings(category, excludeId) {
    try {
      const response = await api.get(`/listings/${excludeId}/similar`);
      return response.data.data.similar || [];
    } catch {
      // Fallback query
      const res = await api.get('/listings', { params: { category, limit: 4 } });
      return (res.data.data.listings || []).filter((l) => l.id !== excludeId);
    }
  },
};
