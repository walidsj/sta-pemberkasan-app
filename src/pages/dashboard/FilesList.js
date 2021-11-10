import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Badge, Box, Flex, Heading, Text } from '@chakra-ui/layout';
import { filesListState } from '../../stores/files';
import { useRecoilValue } from 'recoil';
import { Suspense } from 'react';
import { Link } from 'react-router-dom';
import Icon from '@chakra-ui/icon';
import { FaFile } from 'react-icons/fa';
import MediumCardSkeleton from '../../components/skeletons/MediumCardSkeleton';

const FilesList = () => {
  return (
    <DashboardLayout>
      <Helmet title="Daftar Berkas" />

      <Heading size="md" mb={4} fontWeight="bold">
        Daftar Berkas
      </Heading>

      <Suspense
        fallback={
          <>
            <MediumCardSkeleton />
            <MediumCardSkeleton />
            <MediumCardSkeleton />
          </>
        }
      >
        <ListComponent />
      </Suspense>
    </DashboardLayout>
  );
};

const ListComponent = () => {
  const filesList = useRecoilValue(filesListState);

  return filesList.map(({ name, slug, quantity, user_file }) => (
    <Flex
      as={Link}
      key={slug}
      to={`/unggah-berkas/${slug}`}
      direction="row"
      bg="white"
      shadow="md"
      rounded="xl"
      p={3}
      alignItems="center"
      my={2}
    >
      <Flex bg="red.100" rounded="full" p={3} fontSize="xl" mr={2}>
        <Icon as={FaFile} color="red.800" />
      </Flex>
      <Flex direction="column">
        <Heading size="sm">{name}</Heading>
        <Text>{quantity}</Text>
        <Box>
          {!user_file && <Badge colorScheme="gray">Belum Unggah</Badge>}
          {user_file?.is_locked && !user_file?.is_checked && (
            <Badge colorScheme="yellow">Menunggu Verifikasi</Badge>
          )}
          {user_file?.is_checked && !user_file?.is_verified && (
            <Badge colorScheme="red">Dikembalikan/Ditolak</Badge>
          )}
          {user_file?.is_checked && user_file?.is_verified && (
            <Badge colorScheme="green">Terverifikasi</Badge>
          )}
        </Box>
      </Flex>
    </Flex>
  ));
};

export default FilesList;
