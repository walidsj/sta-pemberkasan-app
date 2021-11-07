import { selector } from 'recoil';
import filesService from '../services/filesService';

export const filesListState = selector({
  key: 'filesListState',
  get: async () => {
    let data = [];
    try {
      const res = await filesService.getAll();
      data = res.data;
    } catch (e) {
      console.log(e);
    }
    return data;
  },
});
