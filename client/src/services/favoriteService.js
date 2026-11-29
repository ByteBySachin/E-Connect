import api from './api';

export const favoriteService = {
  // Get all favorites belonging to logged-in user
  async getFavorites() {
    const response = await api.get('/favorites');
    return response.data.data.favorites || [];
  },

  // Save product to favorites
  async addFavorite(listingId) {
    const response = await api.post(`/favorites/${listingId}`);
    return response.data;
  },

  // Remove product from favorites
  async removeFavorite(listingId) {
    const response = await api.delete(`/favorites/${listingId}`);
    return response.data;
  },
};
