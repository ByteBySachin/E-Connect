import api from './api';

export const enquiryService = {
  // Send enquiry to seller
  async sendEnquiry(enquiryData) {
    const response = await api.post('/enquiries', enquiryData);
    return response.data.data;
  },

  // Get user enquiries (all, received, or sent)
  async getEnquiries(filterType = 'all') {
    const response = await api.get('/enquiries', { params: { filterType } });
    return response.data.data || [];
  },

  // Respond to an enquiry
  async respondToEnquiry(id, responseMessage) {
    const response = await api.patch(`/enquiries/${id}/respond`, { responseMessage });
    return response.data.data;
  },

  // Update status (e.g. mark closed)
  async updateStatus(id, status) {
    const response = await api.patch(`/enquiries/${id}/status`, { status });
    return response.data.data;
  },
};
