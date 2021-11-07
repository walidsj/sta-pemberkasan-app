import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { useRecoilValue } from 'recoil';
import { userState } from '../../stores/user';
import { Box, Flex, Heading, Text } from '@chakra-ui/layout';
import Icon from '@chakra-ui/icon';
import { FaBriefcase, FaCreditCard, FaEnvelope, FaUser } from 'react-icons/fa';
import { Alert } from '@chakra-ui/alert';
import QRCode from 'qrcode.react';

const MyProfile = () => {
  const user = useRecoilValue(userState);

  const userInfo = [
    { icon: FaUser, title: 'Nama Lengkap', content: user.name },
    { icon: FaBriefcase, title: 'Program Studi', content: user.major.name },
    { icon: FaCreditCard, title: 'NPM', content: user.sub },
    { icon: FaEnvelope, title: 'Alamat Surel', content: user.email },
  ];

  return (
    <DashboardLayout>
      <Helmet title="Data Profil" />

      <Alert
        status="success"
        mb={6}
        rounded="xl"
        shadow="md"
        justifyContent="space-between"
        flexDir={{ base: 'column', md: 'row' }}
      >
        <Text>
          Halo, <strong>{user.name}</strong>
          !
          <br />
          Selamat atas kelulusan dan penempatannya.
          <br />
          Anda berhasil diterima di instansi:
          <br />
          <Text as="strong" fontSize="lg">
            {user.agency.name}
          </Text>
        </Text>

        <Box m={2} p={2} rounded="xl" textAlign="center" fontSize="xx-small">
          <QRCode
            style={{ margin: '0 auto' }}
            bgColor="transparent"
            renderAs="svg"
            value={JSON.stringify({
              name: user.name,
              agency: user.agency.name,
            })}
            imageSettings={{
              src: '/images/basic.png',
              x: null,
              y: null,
              height: 24,
              width: 24,
              excavate: true,
            }}
          />
          Pindai untuk mendapatkan tautan grup.
        </Box>
      </Alert>

      <Heading size="md" mb={4} fontWeight="bold">
        Data Profil
      </Heading>

      {userInfo.map(({ icon, title, content }) => (
        <Flex
          key={title}
          direction="row"
          bg="white"
          shadow="md"
          rounded="xl"
          p={3}
          alignItems="center"
          my={2}
        >
          <Flex bg="red.100" rounded="full" p={3} fontSize="xl" mr={2}>
            <Icon as={icon} color="red.800" />
          </Flex>
          <Flex direction="column">
            <Heading size="xs">{title}</Heading>
            <Text>{content}</Text>
          </Flex>
        </Flex>
      ))}

      <Text fontSize="sm" mt={6}>
        Silakan menghubungi{' '}
        <Text
          as="a"
          fontWeight="bold"
          color="red.700"
          href="https://wa.me/6285157626557"
        >
          administrator
        </Text>{' '}
        jika terdapat data yang kurang tepat.
      </Text>
    </DashboardLayout>
  );
};

export default MyProfile;
