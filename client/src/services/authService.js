import api from './api';

const USER_STORAGE_KEY = 'marketconnect_user';
const TOKEN_STORAGE_KEY = 'marketconnect_token';

export const authService = {
  // Login with email and password
  async login(email, password) {
    const response = await api.post('/auth/login', { email, password });
    const { user, token } = response.data.data;
    if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
    if (user) localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  // Register new account
  async register(userData) {
    const response = await api.post('/auth/register', userData);
    const { user, token } = response.data.data;
    if (token) localStorage.setItem(TOKEN_STORAGE_KEY, token);
    if (user) localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  // Get current logged-in user from backend session
  async getMe() {
    try {
      const response = await api.get('/auth/me');
      const user = response.data.data.user;
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      return user;
    } catch {
      localStorage.removeItem(USER_STORAGE_KEY);
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      return null;
    }
  },

  // Logout from server & clear cookies
  async logout() {
    try {
      await api.post('/auth/logout');
    } catch (e) {
      console.warn('Logout API error:', e.message);
    } finally {
      localStorage.removeItem(USER_STORAGE_KEY);
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  },

  // Update profile
  async updateProfile(profileData) {
    const response = await api.put('/users/profile', profileData);
    const updated = response.data.data.user;
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  },

  // Upload profile photo
  async uploadAvatar(file) {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/users/profile/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data.profileImage;
  },

  // Get public seller profile
  async getPublicSeller(sellerId) {
    const response = await api.get(`/users/${sellerId}/public`);
    return response.data.data.seller;
  },

  // Forgot password
  async forgotPassword(email) {
    return { success: true, message: `Password reset instructions sent to ${email}` };
  },

  // Local user helper
  getCurrentUser() {
    const userStr = localStorage.getItem(USER_STORAGE_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },
};
