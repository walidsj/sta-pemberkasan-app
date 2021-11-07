import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Flex, Heading, Text } from '@chakra-ui/layout';
import { filesState } from '../../stores/files';
import { useRecoilState } from 'recoil';
import { useEffect, useState } from 'react';
import swal from 'sweetalert';
import filesService from '../../services/filesService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { Link } from 'react-router-dom';
import Icon from '@chakra-ui/icon';
import { FaFile } from 'react-icons/fa';

const FileList = () => {
  const [filesList, setFilesList] = useRecoilState(filesState);

  const [loading, setLoading] = useState('');

  useEffect(() => {
    const fetchFilesList = async () => {
      setLoading('Memuat Instansi...');
      await filesService
        .getAll()
        .then(({ data }) => {
          setFilesList(data);
          setLoading('');
        })
        .catch(({ response }) => {
          setLoading(response.data.message);
          return swal('Failed', response.data.message, 'error');
        });
    };

    if (!filesList.length) return fetchFilesList();
  }, []);

  return (
    <DashboardLayout>
      <Helmet title="Daftar Berkas" />

      <Heading size="md" mb={4} fontWeight="bold">
        Daftar Berkas
      </Heading>

      {loading && !filesList.length && <LoadingSpinner text={loading} />}

      {filesList.map(({ name, slug, quantity }) => (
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
      ))}
    </DashboardLayout>
  );
};

export default FileList;
