import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Badge, Box, Flex, Heading, Text } from '@chakra-ui/layout';
import { useRecoilValue } from 'recoil';
import { userState } from '../../stores/user';
import { useEffect, useState } from 'react';
import filesService from '../../services/filesService';
import { useParams } from 'react-router';
import swal from 'sweetalert';
import BackButton from '../../components/ui/BackButton';
import HTMLReactParser from 'html-react-parser';
import { Image } from '@chakra-ui/image';
import FsLightbox from 'fslightbox-react';
import { Skeleton, SkeletonText } from '@chakra-ui/skeleton';

const FileUpload = () => {
  const user = useRecoilValue(userState);
  const [file, setFile] = useState();
  const [loading, setLoading] = useState('');

  let { slug } = useParams();

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      await filesService
        .get(slug, user.token)
        .then(({ data }) => {
          setFile(data);
          setLoading(false);
        })
        .catch(({ response }) => {
          setLoading(response.data.message);
          return swal('Failed', response.data.message, 'error');
        });
    };

    fetch();
  }, [slug, user.token]);

  const [toggler, setToggler] = useState({ show: false, slide: 1 });
  const [imageIndex] = useState(0);

  return (
    <DashboardLayout>
      <Helmet title="Daftar Berkas" />

      <BackButton to="/unggah-berkas" mb={3} />

      {!file && (
        <>
          <Skeleton my={2} h={5} />
          <SkeletonText my={2} noOfLines={4} spacing={4} />
          <Flex direction="row" my={2}>
            <Skeleton mr={2} h={36} w={20} />
            <Skeleton ml={2} h={36} w={20} />
          </Flex>
        </>
      )}

      {file && (
        <>
          <Heading size="md" mb={2} fontWeight="bold">
            {file.name}
          </Heading>
          <Box my={1}>
            <Badge colorScheme="yellow">{file.quantity}</Badge>
          </Box>
          <Box>
            <Text my={3}>{file.description}</Text>
            {HTMLReactParser(file.detail)}
          </Box>
          <Text fontWeight="bold" mt={5}>
            Contoh Berkas:
          </Text>
          <Flex direction="row">
            <Image
              shadow="lg"
              cursor="pointer"
              src={file.example1}
              maxH={32}
              m={2}
              rounded="xl"
              onClick={() =>
                setToggler({ ...toggler, show: !toggler.show, slide: 1 })
              }
            />
            <Image
              shadow="lg"
              cursor="pointer"
              src={file.example2}
              maxH={32}
              m={2}
              rounded="xl"
              onClick={() =>
                setToggler({ ...toggler, show: !toggler.show, slide: 2 })
              }
            />
            <FsLightbox
              toggler={toggler.show}
              sources={[file.example1, file.example2]}
              slide={toggler.slide}
              key={imageIndex}
            />
          </Flex>
          <Heading size="md" mt={5} mb={2} fontWeight="bold">
            Unggah Berkas
          </Heading>
          <Text fontSize="sm" my={2}>
            Belum Tersedia.
          </Text>
        </>
      )}
    </DashboardLayout>
  );
};

export default FileUpload;
