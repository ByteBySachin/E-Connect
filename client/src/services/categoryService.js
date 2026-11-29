// Service for category related API calls
import api from './api';

export const categoryService = {
  // Get all categories with counts
  async getCategories() {
    const response = await api.get('/categories');
    return response.data.data.categories || [];
  },
  // Get category details by id/slug
  async getCategoryById(idOrSlug) {
    const response = await api.get(`/categories/${idOrSlug}`);
    return response.data.data.category;
  },
};

// Named export for direct import convenience
export const getCategories = categoryService.getCategories;
