import jwtDecode from 'jwt-decode';
import { atom, selector } from 'recoil';
import surveyAgenciesService from '../services/surveyAgenciesService';

// state untuk data user ketika login
const userAtom = atom({
  key: 'userAtom',
  default: null,
});

export const userState = selector({
  key: 'userState',
  get: ({ get }) => {
    let data = get(userAtom);
    const storage = localStorage.getItem('token')
      ? localStorage.getItem('token')
      : null;
    if (storage)
      return {
        ...jwtDecode(storage),
        token: storage,
      };
    return data;
  },
  set: ({ set }, newToken) => {
    if (newToken) {
      set(userAtom, {
        ...jwtDecode(newToken),
        token: newToken,
      });
    } else {
      localStorage.removeItem('token');
      set(userAtom, null);
    }
  },
});

// state untuk pengisian survey
const userSurveyAtom = atom({
  key: 'userSurveyAtom',
  default: null,
});

export const userSurveyState = selector({
  key: 'userSurveyState',
  get: async ({ get }) => {
    const user = get(userState);
    let data = get(userSurveyAtom);

    const storage = localStorage.getItem('survey');

    if (storage) return JSON.parse(storage);

    try {
      const res = await surveyAgenciesService.me(user.token);
      localStorage.setItem('survey', JSON.stringify(res.data));
      data = res.data;
    } catch (error) {
      console.log(error);
    }

    return data;
  },
  set: ({ set }, newValue) => {
    if (newValue) {
      localStorage.setItem('survey', JSON.stringify(newValue));
      set(userSurveyAtom, newValue);
    } else {
      localStorage.removeItem('survey');
      set(userSurveyAtom, null);
    }
  },
});
