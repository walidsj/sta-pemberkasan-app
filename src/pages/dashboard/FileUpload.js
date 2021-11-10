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
import { Input } from '@chakra-ui/input';
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
} from '@chakra-ui/accordion';
import {
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
} from '@chakra-ui/form-control';
import { Checkbox } from '@chakra-ui/checkbox';
import { Button } from '@chakra-ui/button';
import { Alert, AlertIcon } from '@chakra-ui/alert';
import Dropzone from 'react-dropzone';
import Icon from '@chakra-ui/icon';
import { FaFile } from 'react-icons/fa';
import ReactInputMask from 'react-input-mask';
import { object, string } from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

const schema = object().shape({
  whatsapp: string().required('No. WhatsApp aktif harus diisi.'),
});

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

  const [isAgree, setIsAgree] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
  });

  const onSubmit = async values => {
    swal({
      title: 'Unggah berkas belum dibuka.',
      icon: 'error',
    });
  };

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

          <Flex
            direction="column"
            bg="white"
            shadow="md"
            rounded="xl"
            p={3}
            mt={8}
            mb={4}
          >
            <Heading size="md" mb={2.5}>
              Unggah Berkas
            </Heading>

            <Alert status="warning" my={2.5} rounded="xl" shadow="md">
              <AlertIcon />
              <Text>
                Berkas yang telah diunggah <strong>tidak dapat diubah</strong>.
                Berkas dapat diubah hanya jika dinyatakan ditolak/dikembalikan
                (karena tidak memenuhi ketentuan) oleh Tim STA '18{' '}
                <strong>setelah dilakukan proses verifikasi</strong>.
              </Text>
            </Alert>

            <Flex as="form" flexDir="column" onSubmit={handleSubmit(onSubmit)}>
              <FormControl my={2.5} isRequired isInvalid={errors.whatsapp}>
                <FormLabel>No. WhatsApp Aktif</FormLabel>
                <Input
                  {...register('whatsapp')}
                  as={ReactInputMask}
                  mask="+62 999-9999-99999"
                  maskChar={null}
                  rounded="xl"
                  placeholder="No. WhatsApp Aktif"
                />
                <FormErrorMessage>{errors.whatsapp?.message}</FormErrorMessage>
                <FormHelperText>
                  No. WhatsApp aktif diperlukan untuk menerima pemberitahuan
                  status berkas oleh Tim STA'18 dalam rangka mempermudah
                  jalannya verifikasi berkas.
                </FormHelperText>
              </FormControl>
              <FormControl my={2.5}>
                <FormLabel>{file.name}</FormLabel>
                <Dropzone onDrop={acceptedFiles => console.log(acceptedFiles)}>
                  {({ getRootProps, getInputProps }) => (
                    <Box
                      rounded="xl"
                      cursor="pointer"
                      bg="gray.50"
                      borderWidth={2}
                      borderStyle="dashed"
                      borderColor="gray.300"
                      textAlign="center"
                      p={3}
                      {...getRootProps()}
                    >
                      <Input {...getInputProps()} />
                      <Icon as={FaFile} color="red.700" fontSize={30} mb={2} />
                      <Text fontStyle="italic" fontSize="sm">
                        Seret dan jatuhkan berkas Anda di sini, atau klik kotak
                        ini.
                      </Text>
                    </Box>
                  )}
                </Dropzone>
                <FormHelperText>
                  Berkas yang diunggah harus merupakan hasil pindai menggunakan
                  mesin <i>scanner</i>,{' '}
                  <strong>
                    tidak boleh menggunakan aplikasi <i>scanner</i>
                  </strong>{' '}
                  di <i>smartphone</i>.
                </FormHelperText>
              </FormControl>
              <FormControl my={2.5}>
                <Checkbox
                  colorScheme="green"
                  onChange={() => setIsAgree(!isAgree)}
                >
                  Saya telah mengisi formulir unggah berkas ini dengan benar.
                </Checkbox>
              </FormControl>
              <FormControl my={2.5}>
                <Button
                  w="full"
                  type="submit"
                  colorScheme="red"
                  boxShadow="lg"
                  rounded="xl"
                  disabled={!isAgree}
                  isLoading={isSubmitting}
                >
                  Unggah
                </Button>
              </FormControl>
            </Flex>
          </Flex>
        </>
      )}
    </DashboardLayout>
  );
};

export default FileUpload;
