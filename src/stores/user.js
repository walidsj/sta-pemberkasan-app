import jwtDecode from 'jwt-decode';
import { atom } from 'recoil';

export const userState = atom({
  key: 'userState',
  default: localStorage.getItem('token')
    ? {
        ...jwtDecode(localStorage.getItem('token')),
        token: localStorage.getItem('token'),
      }
    : '',
});

export const userSurveyAgencyState = atom({
  key: 'userSurveyAgencyState',
  default: localStorage.getItem('survey')
    ? JSON.parse(localStorage.getItem('survey'))
    : '',
});
