import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { useRecoilValue } from 'recoil';
import { userDataState, userState } from '../../stores/user';
import { Box, Heading, Text } from '@chakra-ui/layout';
import { Alert } from '@chakra-ui/alert';
import QRCode from 'qrcode.react';
import { Button } from '@chakra-ui/button';
import { Suspense } from 'react';
import { SkeletonText } from '@chakra-ui/react';

const Announcement = () => {
  const user = useRecoilValue(userState);

  return (
    <DashboardLayout>
      <Helmet title="Pengumuman" />

      <Heading size="md" mb={4} fontWeight="bold">
        Pengumuman Penempatan
      </Heading>

      {/* <Text fontSize="sm" my={2}>
        Belum Tersedia.
      </Text> */}

      <Suspense fallback={<SkeletonText />}>
        <AnnouncementCard />
      </Suspense>
    </DashboardLayout>
  );
};

const AnnouncementCard = () => {
  const user = useRecoilValue(userDataState);

  return (
    <Alert
      status="success"
      mb={6}
      rounded="xl"
      shadow="md"
      justifyContent="space-between"
      flexDir={{ base: 'column', sm: 'row' }}
    >
      <Text>
        <Text as="span" fontSize="xl">
          Selamat, <strong>{user.name}</strong>!
        </Text>
        <br />
        Anda telah dinyatakan diterima di instansi (Kementerian / Lembaga /
        Pemerintah Daerah):
        <br />
        <Text as="strong" fontSize="xl">
          {user?.agency?.name || '---'}
        </Text>
        <br />
        berdasarkan PENGUMUMAN NOMOR PENG-2/SJ/2021.
        <br />
        <br />
        <Text as="span" fontSize="sm">
          Unduh dokumen pengumuman lengkapnya{' '}
          <a href="/docs/Peng2_CPNS2021.pdf">
            <Button colorScheme="green" size="xs">
              peng
            </Button>
          </a>
          <a href="/docs/Lampiran1_Peng2_CPNS2021.pdf">
            <Button colorScheme="green" size="xs">
              lampiran
            </Button>
          </a>
        </Text>
      </Text>

      <Box m={2} p={2} rounded="xl" textAlign="center" fontSize="xx-small">
        <QRCode
          style={{ margin: '0 auto' }}
          bgColor="transparent"
          renderAs="svg"
          value={user?.agency?.group_link || 'https://wa.me'}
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
  );
};

export default Announcement;
