import { selector } from 'recoil';
import filesService from '../services/filesService';
import { userState } from './user';

export const filesListState = selector({
  key: 'filesListState',
  get: async ({ get }) => {
    const user = get(userState);

    let data = [];
    try {
      const res = await filesService.getAll(user.token);
      data = res.data;
    } catch (e) {
      console.log(e);
    }
    return data;
  },
});
