import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { useRecoilValue } from 'recoil';
import { userState } from '../../stores/user';
import { Box, Heading, Text } from '@chakra-ui/layout';
import { Alert } from '@chakra-ui/alert';
import QRCode from 'qrcode.react';

const Announcement = () => {
  const user = useRecoilValue(userState);

  return (
    <DashboardLayout>
      <Helmet title="Data Profil" />

      <Heading size="md" mb={4} fontWeight="bold">
        Pengumuman Penempatan
      </Heading>

      <Text fontSize="sm" my={2}>
        Belum Tersedia.
      </Text>

      {/* <Alert
        status="success"
        mb={6}
        rounded="xl"
        shadow="md"
        justifyContent="space-between"
        flexDir={{ base: 'column', sm: 'row' }}
      >
        <Text>
          <Text as="span" fontSize="lg">
            Selamat, <strong>{user.name}</strong>!
          </Text>
          <br />
          Anda telah dinyatakan diterima di instansi (Kementerian / Lembaga /
          Pemerintah Daerah):
          <br />
          <Text as="strong" fontSize="lg">
            BUMDES KALIREJO
          </Text>
          <br />
          berdasarkan Peraturan Sekretaris Jenderal Kementerian Keuangan No.
          PER-XX/SJ/2021.
        </Text>

        <Box m={2} p={2} rounded="xl" textAlign="center" fontSize="xx-small">
          <QRCode
            style={{ margin: '0 auto' }}
            bgColor="transparent"
            renderAs="svg"
            value={user.name}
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
      </Alert> */}
    </DashboardLayout>
  );
};

export default Announcement;
