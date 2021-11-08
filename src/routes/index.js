import { BrowserRouter, Route, Switch } from 'react-router-dom';
import { AuthenticatedRoute } from './AuthenticatedRoute';
import { UnauthenticatedRoute } from './UnauthenticatedRoute';
import Login from '../pages/auth/Login';
import ScrollToTop from '../components/ScrollToTop';
import MyProfile from '../pages/dashboard/MyProfile';
import Survey from '../pages/dashboard/Survey';
import Finalization from '../pages/dashboard/Finalization';
import FileUpload from '../pages/dashboard/FileUpload';
import FilesList from '../pages/dashboard/FilesList';
import Announcement from '../pages/dashboard/Announcement';

export const Router = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Switch>
        <UnauthenticatedRoute path="/login" children={<Login />} />

        <AuthenticatedRoute path="/" exact children={<MyProfile />} />
        <AuthenticatedRoute path="/isi-survei" exact children={<Survey />} />
        <AuthenticatedRoute
          path="/pengumuman"
          exact
          children={<Announcement />}
        />
        <AuthenticatedRoute
          path="/unggah-berkas"
          exact
          children={<FilesList />}
        />
        <AuthenticatedRoute
          path="/unggah-berkas/:slug"
          exact
          children={<FileUpload />}
        />
        <AuthenticatedRoute
          path="/finalisasi"
          exact
          children={<Finalization />}
        />

        <Route>404 Not Found</Route>
      </Switch>
    </BrowserRouter>
  );
};
