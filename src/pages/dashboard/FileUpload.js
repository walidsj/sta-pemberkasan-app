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
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
} from '@chakra-ui/accordion';
import PagePhotoSkeleton from '../../components/skeletons/PagePhotoSkeleton';
import UploadFileForm from '../../components/forms/UploadFileForm';
import _ from 'lodash';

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

      {!file && <PagePhotoSkeleton />}

      {file && (
        <>
          <Heading size="lg" mb={2} fontWeight="bold">
            {file.name}
          </Heading>

          <Box my={1}>
            <Badge colorScheme="yellow">{file.quantity}</Badge>
          </Box>

          <Box my={4}>{HTMLReactParser(file.description)}</Box>

          <Accordion borderColor="transparent" mb={2} allowMultiple>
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
              maxH={28}
              m={1}
              rounded="xl"
              onClick={() =>
                setToggler({ ...toggler, show: !toggler.show, slide: 1 })
              }
            />
            {file?.example2 && (
              <Image
                shadow="lg"
                cursor="pointer"
                src={file.example2}
                maxH={28}
                m={1}
                rounded="xl"
                onClick={() =>
                  setToggler({ ...toggler, show: !toggler.show, slide: 2 })
                }
              />
            )}
            {file?.example3 && (
              <Image
                shadow="lg"
                cursor="pointer"
                src={file.example3}
                maxH={28}
                m={1}
                rounded="xl"
                onClick={() =>
                  setToggler({ ...toggler, show: !toggler.show, slide: 3 })
                }
              />
            )}
            {file?.example4 && (
              <Image
                shadow="lg"
                cursor="pointer"
                src={file.example4}
                maxH={28}
                m={1}
                rounded="xl"
                onClick={() =>
                  setToggler({ ...toggler, show: !toggler.show, slide: 4 })
                }
              />
            )}
            {file?.example5 && (
              <Image
                shadow="lg"
                cursor="pointer"
                src={file.example5}
                maxH={28}
                m={1}
                rounded="xl"
                onClick={() =>
                  setToggler({ ...toggler, show: !toggler.show, slide: 5 })
                }
              />
            )}
            <FsLightbox
              toggler={toggler.show}
              sources={[
                file.example1,
                file.example2,
                file.example3,
                file.example4,
                file.example5,
              ].filter(val => {
                if (val) return true;
                return false;
              })}
              slide={toggler.slide}
              key={imageIndex}
            />
          </Flex>

          <Heading size="md" fontWeight="bold" my={4}>
            FAQ
          </Heading>

          {file.faqs.length ? (
            <Accordion borderColor="transparent" allowToggle>
              {file.faqs.map(({ name, description }, key) => (
                <AccordionItem key={key}>
                  <AccordionButton boxShadow="md" rounded="lg">
                    <Box flex="1" textAlign="left">
                      {++key}. {name}
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    {HTMLReactParser(description)}
                  </AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <Text>Belum Tersedia.</Text>
          )}

          {file.is_active ? (
            <UploadFileForm file={file} />
          ) : (
            <Text fontWeight="bold" mt={6}>
              Formulir unggah berkas belum dibuka.
            </Text>
          )}
        </>
      )}
    </DashboardLayout>
  );
};

export default FileUpload;
