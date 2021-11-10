import axios from 'axios';
import { API_URL } from '../utils/constant';

export default {
  store: async (values, file_id, token, onUploadProgress) => {
    try {
      const response = await axios.post(
        `${API_URL}/user-files/${file_id}`,
        values,
        {
          headers: { Authorization: `Bearer ${token}` },
          onUploadProgress,
        }
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
