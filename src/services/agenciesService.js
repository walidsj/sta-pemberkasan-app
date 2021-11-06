import axios from 'axios';
import { API_URL } from '../utils/constant';

export default {
  getAll: async () => {
    try {
      const response = await axios.get(`${API_URL}/agencies`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
