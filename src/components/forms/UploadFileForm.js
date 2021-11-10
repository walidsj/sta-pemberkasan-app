import { Box, Flex, Heading, Text } from '@chakra-ui/layout';
import { Input } from '@chakra-ui/input';
import {
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
} from '@chakra-ui/form-control';
import { Checkbox } from '@chakra-ui/checkbox';
import { Button } from '@chakra-ui/button';
import { Alert, AlertIcon } from '@chakra-ui/alert';
import { useDropzone } from 'react-dropzone';
import Icon from '@chakra-ui/icon';
import { FaFileUpload } from 'react-icons/fa';
import ReactInputMask from 'react-input-mask';
import { mixed, object, string } from 'yup';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useState } from 'react';
import swal from 'sweetalert';
import { Image } from '@chakra-ui/image';
import { Page, Document, pdfjs } from 'react-pdf/dist/esm/entry.webpack';
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const schema = object().shape({
  whatsapp: string().required('No. WhatsApp aktif harus diisi.'),
  file: mixed().required('Berkas harus dipilih.'),
});

function UploadFileForm({ file }) {
  const [isAgree, setIsAgree] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
  });

  const onSubmit = async values => {
    console.log(values);
  };

  const [selectedFile, setSelectedFile] = useState([]);
  const [rejectedFile, setRejectedFile] = useState([]);

  const {
    acceptedFiles,
    fileRejections,
    getRootProps,
    getInputProps,
    isDragActive,
  } = useDropzone({
    accept: 'image/jpeg, image/png, application/pdf',
    multiple: false,
    maxFiles: 1,
    maxSize: 2000000,
    onDrop: acceptedFiles => {
      console.log(acceptedFiles);
      setSelectedFile(
        acceptedFiles.map(file =>
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          })
        )
      );
    },
    onDropRejected: fileRejections => {
      setRejectedFile(fileRejections);
    },
  });

  useEffect(
    () => () => {
      selectedFile.forEach(file => URL.revokeObjectURL(file.preview)); // Make sure to revoke the data uris to avoid memory leaks
    },
    [selectedFile]
  );

  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(null);
  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  const userFiles = selectedFile.map(file => (
    <Flex
      direction={{ base: 'column', md: 'row' }}
      alignItems="center"
      key={file.path}
    >
      <Box mb={3}>
        {file.type !== 'application/pdf' && (
          <Image src={file.preview} width={300} />
        )}
        {file.type === 'application/pdf' && (
          <>
            <Document file={file.preview} onLoadSuccess={onDocumentLoadSuccess}>
              <Page pageNumber={pageNumber} width={300} />
            </Document>
            {numPages > 1 && (
              <>
                <Button
                  size="sm"
                  mr={2}
                  onClick={() => {
                    if (pageNumber > 1) setPageNumber(pageNumber - 1);
                  }}
                >
                  Prev
                </Button>
                <Button size="sm" onClick={() => setPageNumber(pageNumber + 1)}>
                  Next
                </Button>
              </>
            )}
            <Text fontSize="xs">
              Halaman {pageNumber} dari {numPages}
            </Text>
          </>
        )}
      </Box>
      <Box ml={3} textAlign={{ base: 'center', md: 'left' }}>
        <strong>{file.path}</strong>
        <br />
        {file.size > 1000000
          ? `${Number(file.size / 1000000).toFixed(2)} MB`
          : `${Number(file.size / 1000).toFixed(2)} KB`}
      </Box>
    </Flex>
  ));

  return (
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
          Berkas yang telah diunggah <strong>tidak dapat diubah</strong>. Berkas
          dapat diubah hanya jika dinyatakan ditolak/dikembalikan (karena tidak
          memenuhi ketentuan) oleh Tim STA '18{' '}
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
            No. WhatsApp aktif diperlukan untuk menerima pemberitahuan status
            berkas oleh Tim STA'18 dalam rangka mempermudah jalannya verifikasi
            berkas.
          </FormHelperText>
        </FormControl>
        <FormControl my={2.5} isRequired isInvalid={errors.file}>
          <FormLabel>{file.name}</FormLabel>
          <Controller
            render={({ field: { onChange } }) => (
              <Box
                rounded="xl"
                cursor="pointer"
                bg={
                  selectedFile.length
                    ? 'green.100'
                    : rejectedFile.length
                    ? 'red.400'
                    : 'gray.50'
                }
                borderWidth={2}
                borderStyle="dashed"
                borderColor="gray.300"
                textAlign="center"
                p={3}
                {...getRootProps()}
              >
                <input type="file" {...getInputProps({ onChange })} />
                {!selectedFile.length && (
                  <Icon
                    as={FaFileUpload}
                    color="red.700"
                    fontSize={30}
                    mb={2}
                  />
                )}

                <Box fontStyle="italic" fontSize="sm">
                  {selectedFile.length ? (
                    userFiles
                  ) : rejectedFile.length ? (
                    rejectedFile.map(file => {
                      return file.errors.map(err => {
                        return err.message;
                      });
                    })
                  ) : (
                    <>
                      Seret dan jatuhkan berkas Anda di sini, atau klik kotak
                      ini.
                      <Text fontSize="xs">
                        <strong>Tipe Berkas:</strong> Gambar (.JPG, .JPEG,
                        .PNG), Dokumen (.PDF)
                        <br />
                        <strong>Ukuran Maksimal:</strong> 2 MB
                      </Text>
                    </>
                  )}
                </Box>
              </Box>
            )}
            name="file"
            control={control}
            defaultValue=""
          />

          <FormErrorMessage>{errors.file?.message}</FormErrorMessage>
          <FormHelperText>
            Berkas yang diunggah harus merupakan hasil pindai menggunakan mesin{' '}
            <i>scanner</i>,{' '}
            <strong>
              tidak boleh menggunakan aplikasi <i>scanner</i>
            </strong>{' '}
            di <i>smartphone</i>.
          </FormHelperText>
        </FormControl>
        <FormControl my={2.5}>
          <Checkbox colorScheme="green" onChange={() => setIsAgree(!isAgree)}>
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
            disabled={
              isAgree &&
              acceptedFiles.length &&
              !fileRejections.length &&
              !isDragActive
                ? false
                : true
            }
            isLoading={isSubmitting}
          >
            Unggah
          </Button>
        </FormControl>
      </Flex>
    </Flex>
  );
}

export default UploadFileForm;
