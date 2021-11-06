import { BrowserRouter, Route, Switch } from 'react-router-dom';
import { AuthenticatedRoute } from './AuthenticatedRoute';
import { UnauthenticatedRoute } from './UnauthenticatedRoute';
import Login from '../pages/auth/Login';
import ScrollToTop from '../components/ScrollToTop';
import MyProfile from '../pages/dashboard/MyProfile';
import Survey from '../pages/dashboard/Survey';

export const Router = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Switch>
        <UnauthenticatedRoute path="/login" children={<Login />} />

        <AuthenticatedRoute path="/" exact children={<MyProfile />} />
        <AuthenticatedRoute path="/isi-survei" exact children={<Survey />} />
        <AuthenticatedRoute
          path="/unggah-berkas"
          exact
          children={<MyProfile />}
        />
        <AuthenticatedRoute
          path="/verifikasi-berkas"
          exact
          children={<MyProfile />}
        />
        <AuthenticatedRoute path="/finalisasi" exact children={<MyProfile />} />

        <Route>404 Not Found</Route>
      </Switch>
    </BrowserRouter>
  );
};
