import axios from 'axios';
import { API_URL } from '../utils/constant';

export default {
  login: async values => {
    try {
      const response = await axios.post(`${API_URL}/login`, values);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  me: async token => {
    try {
      const response = await axios.get(`${API_URL}/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
