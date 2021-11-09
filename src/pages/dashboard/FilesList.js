import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Flex, Heading, Text } from '@chakra-ui/layout';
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

  return filesList.map(({ name, slug, quantity }) => (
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
      </Flex>
    </Flex>
  ));
};

export default FilesList;
