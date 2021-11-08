import jwtDecode from 'jwt-decode';
import { atom, selector } from 'recoil';
import authService from '../services/authService';
import surveyAgenciesService from '../services/surveyAgenciesService';

// state untuk data user ketika login
const userAtom = atom({
  key: 'userAtom',
  default: localStorage.getItem('token')
    ? {
        ...jwtDecode(localStorage.getItem('token')),
        token: localStorage.getItem('token'),
      }
    : null,
});

export const userState = selector({
  key: 'userState',
  get: ({ get }) => {
    return get(userAtom);
  },
  set: ({ set }, newToken) => {
    if (newToken) {
      localStorage.setItem('token', newToken);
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

// state untuk data user lengkap
export const userDataState = selector({
  key: 'userDataState',
  get: async ({ get }) => {
    const user = get(userState);
    let data = null;
    try {
      const res = await authService.me(user.token);
      data = res.data;
    } catch (e) {
      console.log(e);
    }
    return data;
  },
});

// state untuk pengisian survey
const userSurveyAtom = atom({
  key: 'userSurveyAtom',
  default: localStorage.getItem('survey')
    ? JSON.parse(localStorage.getItem('survey'))
    : null,
});

export const userSurveyState = selector({
  key: 'userSurveyState',
  get: async ({ get }) => {
    const user = get(userState);
    let data = get(userSurveyAtom);
    if (data) return data;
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
