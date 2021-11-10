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
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
} from '@chakra-ui/accordion';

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
          <Heading size="lg" mb={2} fontWeight="bold">
            {file.name}
          </Heading>
          <Box my={1}>
            <Badge colorScheme="yellow">{file.quantity}</Badge>
          </Box>
          <Box my={4}>{HTMLReactParser(file.description)}</Box>
          <Accordion borderColor="transparent" allowMultiple>
            <AccordionItem>
              <AccordionButton boxShadow="md" rounded="lg">
                <Box flex="1" textAlign="left" fontWeight="bold">
                  Persyaratan
                </Box>
                <AccordionIcon />
              </AccordionButton>
              <AccordionPanel pb={4}>
                {HTMLReactParser(file.spesification)}
              </AccordionPanel>
            </AccordionItem>
            <AccordionItem>
              <AccordionButton boxShadow="md" rounded="lg">
                <Box flex="1" textAlign="left" fontWeight="bold">
                  Hal-Hal yang Harus Diperhatikan
                </Box>
                <AccordionIcon />
              </AccordionButton>
              <AccordionPanel pb={4}>
                {HTMLReactParser(file.detail)}
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
          <Heading size="md" fontWeight="bold" my={4}>
            Contoh Berkas:
          </Heading>
          <Flex direction="row">
            <Image
              shadow="lg"
              cursor="pointer"
              src={file.example1}
              maxH={36}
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
              maxH={36}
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
          <Heading size="md" fontWeight="bold" my={4}>
            FAQ
          </Heading>
          <Accordion borderColor="transparent" allowToggle>
            <AccordionItem>
              <AccordionButton boxShadow="md" rounded="lg">
                <Box flex="1" textAlign="left">
                  1. Apa saja keperluan yang diperbolehkan dalam SKCK?
                </Box>
                <AccordionIcon />
              </AccordionButton>
              <AccordionPanel pb={4}>
                Yang diperbolehkan adalah: <br />- Pengangkatan CPNS <br />-
                Persyaratan Pengangkatan CPNS <br />- Syarat Pelengkap
                Pengangkatan CPNS
              </AccordionPanel>
            </AccordionItem>
            <AccordionItem>
              <AccordionButton boxShadow="md" rounded="lg">
                <Box flex="1" textAlign="left">
                  2. Apa saja pekerjaan yang diperbolehkan dalam SKCK?
                </Box>
                <AccordionIcon />
              </AccordionButton>
              <AccordionPanel pb={4}>
                Yang diperbolehkan adalah: <br />- Mahasiswa <br />- Mahasiswi{' '}
                <br />- Belum Bekerja <br />- Pelajar/Mahasiswa <br />- "-"
                (strip tanpa tanda kutip)
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
          <Heading size="md" mt={8} mb={4} fontWeight="bold">
            Unggah Berkas
          </Heading>
          <Text>Belum Tersedia.</Text>
        </>
      )}
    </DashboardLayout>
  );
};

export default FileUpload;
