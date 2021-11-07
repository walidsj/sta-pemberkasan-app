import axios from 'axios';
import { API_URL } from '../utils/constant';

export default {
  save: async (values, token) => {
    try {
      const response = await axios.post(`${API_URL}/survey-agencies`, values, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  me: async token => {
    try {
      const response = await axios.get(`${API_URL}/my/survey-agency`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
