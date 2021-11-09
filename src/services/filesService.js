import axios from 'axios';
import { API_URL } from '../utils/constant';

export default {
  getAll: async () => {
    try {
      const response = await axios.get(`${API_URL}/files`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  get: async (slug, token) => {
    try {
      const response = await axios.get(`${API_URL}/files/${slug}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
