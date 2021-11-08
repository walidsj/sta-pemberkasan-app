import { selector } from 'recoil';
import agenciesService from '../services/agenciesService';

export const agenciesListState = selector({
  key: 'agenciesListState',
  get: async () => {
    let data = [];
    try {
      const res = await agenciesService.getAll();
      data = res.data;
    } catch (e) {
      console.log(e);
    }
    return data;
  },
});
