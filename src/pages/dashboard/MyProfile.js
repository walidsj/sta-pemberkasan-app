import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { useRecoilValue } from 'recoil';
import { userState } from '../../stores/user';
import { Box, Flex, Heading, Text } from '@chakra-ui/layout';
import Icon from '@chakra-ui/icon';
import { FaBriefcase, FaCreditCard, FaEnvelope } from 'react-icons/fa';
import { Alert } from '@chakra-ui/alert';
import QRCode from 'qrcode.react';

const MyProfile = () => {
  const user = useRecoilValue(userState);

  const userInfo = [
    { icon: FaCreditCard, title: 'No. Pokok Mahasiswa', content: user.sub },
    { icon: FaBriefcase, title: 'Program Studi', content: user.major.name },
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
        flexDir={{ base: 'column', sm: 'row' }}
      >
        <Text>
          <Text as="span" fontSize="lg">
            Halo, <strong>{user.name}</strong>!
          </Text>
          <br />
          Selamat, Anda telah dinyatakan diterima di instansi (Kementerian /
          Lembaga / Pemerintah Daerah)
          <br />
          <Text as="strong" fontSize="lg">
            {user.agency.name}
          </Text>
          <br />
          berdasarkan Peraturan Menteri Keuangan No. 10/PMK/2021.
        </Text>

        <Box m={2} p={2} rounded="xl" textAlign="center" fontSize="xx-small">
          <QRCode
            style={{ margin: '0 auto' }}
            bgColor="transparent"
            renderAs="svg"
            value={user.agency.group_link || user.name}
            imageSettings={{
              src: '/images/basic.png',
              x: null,
              y: null,
              height: 24,
              width: 24,
            }}
          />
          Pindai untuk mendapatkan tautan grup.
        </Box>
      </Alert>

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
        jika terdapat data yang tidak sesuai.
      </Text>
    </DashboardLayout>
  );
};

export default MyProfile;
