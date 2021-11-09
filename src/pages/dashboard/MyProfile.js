import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { useRecoilValue } from 'recoil';
import { userDataState, userState } from '../../stores/user';
import { Flex, Heading, Text } from '@chakra-ui/layout';
import Icon from '@chakra-ui/icon';
import {
  FaBirthdayCake,
  FaBriefcase,
  FaCalendarWeek,
  FaCreditCard,
  FaEnvelope,
  FaFileInvoice,
  FaIdCardAlt,
  FaMapMarkerAlt,
  FaMoon,
  FaSchool,
  FaUser,
  FaUserCog,
  FaVenusMars,
} from 'react-icons/fa';
import { Suspense } from 'react';
import { Alert, AlertIcon } from '@chakra-ui/alert';
import { Button } from '@chakra-ui/button';
import SmallCardSkeleton from '../../components/skeletons/SmallCardSkeleton';

const MyProfile = () => {
  const user = useRecoilValue(userState);

  const accountInfo = [
    { icon: FaEnvelope, title: 'Alamat Surel', content: user.email },
    { icon: FaCreditCard, title: 'NPM', content: user.sub || '-' },
    { icon: FaUserCog, title: 'Jenis Akun', content: user.role },
  ];

  return (
    <DashboardLayout>
      <Helmet title="Data Profil" />

      <Heading size="md" mb={4} fontWeight="bold">
        Informasi Akun
      </Heading>

      {accountInfo.map(({ icon, title, content }) => (
        <Flex
          key={title}
          direction="row"
          bg="white"
          shadow="md"
          rounded="xl"
          p={2}
          alignItems="center"
          my={2}
        >
          <Flex bg="red.100" rounded="full" p={2} fontSize="xl" mr={2}>
            <Icon as={icon} color="red.800" />
          </Flex>
          <Flex direction="column">
            <Heading size="xs">{title}</Heading>
            <Text>{content}</Text>
          </Flex>
        </Flex>
      ))}

      <Heading size="md" my={4} fontWeight="bold">
        Identitas Diri
      </Heading>

      <Suspense
        fallback={
          <>
            <SmallCardSkeleton />
            <SmallCardSkeleton />
            <SmallCardSkeleton />
          </>
        }
      >
        <UserInfo />
      </Suspense>
    </DashboardLayout>
  );
};

const UserInfo = () => {
  const user = useRecoilValue(userDataState);

  const userInfo = [
    { icon: FaUser, title: 'Nama Lengkap', content: user.name || '-' },
    {
      icon: FaVenusMars,
      title: 'Jenis Kelamin',
      content: user.sex || '-',
    },
    { icon: FaIdCardAlt, title: 'NIK', content: user.nik || '-' },

    {
      icon: FaMapMarkerAlt,
      title: 'Tempat Lahir',
      content: user.birth_place || '-',
    },
    {
      icon: FaBirthdayCake,
      title: 'Tanggal Lahir',
      content: user.birth_date || '-',
    },
    {
      icon: FaMoon,
      title: 'Agama',
      content: user.religion || '-',
    },
    {
      icon: FaBriefcase,
      title: 'Program Studi',
      content: user.major.name || '-',
    },
    {
      icon: FaSchool,
      title: 'Kelas',
      content: user.class || '-',
    },
    {
      icon: FaFileInvoice,
      title: 'No. Ijazah',
      content: user.ijazah_number || '-',
    },
    {
      icon: FaCalendarWeek,
      title: 'Tanggal Ijazah',
      content: user.ijazah_date || '-',
    },
  ];

  return (
    <>
      <Alert status="warning" mb={3} rounded="xl" shadow="md">
        <AlertIcon />
        <Text>
          Silakan periksa data Anda dan mengisi formulir{' '}
          <Button
            as="a"
            size="xs"
            colorScheme="red"
            href="https://bit.ly/KonfirmasiDataIjazahPKNSTAN"
            target="_blank"
            rel="noreferrer"
          >
            di sini
          </Button>{' '}
          jika data sudah benar maupun terdapat malasuai data. Pastikan data
          identitas diri Anda <strong>lengkap</strong> dan{' '}
          <strong>benar</strong>.
        </Text>
      </Alert>

      {userInfo.map(({ icon, title, content }) => (
        <Flex
          key={title}
          direction="row"
          bg="white"
          shadow="md"
          rounded="xl"
          p={2}
          alignItems="center"
          my={2}
        >
          <Flex bg="red.100" rounded="full" p={2} fontSize="xl" mr={2}>
            <Icon as={icon} color="red.800" />
          </Flex>
          <Flex direction="column">
            <Heading size="xs">{title}</Heading>
            <Text>{content}</Text>
          </Flex>
        </Flex>
      ))}
    </>
  );
};

export default MyProfile;
