import { IconButton } from '@chakra-ui/button';
import { useSetRecoilState } from 'recoil';
import { userState, userSurveyState } from '../../stores/user';
import { FaSignOutAlt } from 'react-icons/fa';
import swal from 'sweetalert';

const LogoutButton = () => {
  const setUserState = useSetRecoilState(userState);
  const setUserSurvey = useSetRecoilState(userSurveyState);

  const logout = async () => {
    swal({
      title: 'Anda yakin akan keluar dari akun Anda?',
      icon: 'warning',
      dangerMode: true,
      buttons: ['Batal', 'Ya, Yakin.'],
    }).then(value => {
      if (value) {
        localStorage.clear();
        setUserState(null);
        setUserSurvey(null);
      }
    });
  };

  return (
    <IconButton
      variant="ghost"
      aria-label="Navigation toggle"
      size="md"
      icon={<FaSignOutAlt />}
      cursor="pointer"
      _hover={{ bg: 'transparent' }}
      onClick={() => logout()}
    />
  );
};

export default LogoutButton;
