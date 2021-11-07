import { selector } from 'recoil';
import agenciesService from '../services/agenciesService';

export const agenciesListState = selector({
  key: 'agenciesListState',
  get: async () => {
    const res = await agenciesService.getAll();

    if (res.error) {
      throw res.error;
    }

    return res.data;
  },
  default: [],
});
