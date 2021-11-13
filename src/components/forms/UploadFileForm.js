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
import { FaFileDownload, FaFileUpload } from 'react-icons/fa';
import ReactInputMask from 'react-input-mask';
import { mixed, object, string } from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useState } from 'react';
import swal from 'sweetalert';
import { Image } from '@chakra-ui/image';
import { Page, Document, pdfjs } from 'react-pdf/dist/esm/entry.webpack';
import userFilesService from '../../services/userFilesService';
import { userState } from '../../stores/user';
import { useRecoilValue } from 'recoil';
import { Progress } from '@chakra-ui/progress';
import QRCode from 'qrcode.react';
import dayjs from 'dayjs';
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const schema = object().shape({
  whatsapp: string().required('No. WhatsApp aktif harus diisi.'),
  file: mixed().required('Berkas harus dipilih.'),
});

function UploadFileForm({ file }) {
  const user = useRecoilValue(userState);
  const [isAgree, setIsAgree] = useState(false);
  const [fileInfo, setFileInfo] = useState(file);
  const [progress, setProgress] = useState(0);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
  });

  const onSubmit = async values => {
    swal({
      title: 'Apakah berkas yang Anda pilih sudah benar?',
      icon: 'warning',
      dangerMode: true,
      buttons: ['Batal', 'Ya, Sudah Benar.'],
    }).then(async value => {
      if (value) {
        const data = new FormData();
        data.append('file', values.file);
        data.append('whatsapp', values.whatsapp);

        await userFilesService
          .store(data, fileInfo.id, user.token, event => {
            setProgress(Math.round((100 * event.loaded) / event.total));
          })
          .then(({ data, message }) => {
            setProgress(0);
            setFileInfo({ ...fileInfo, user_file: data });
            return swal('Success!', message, 'success');
          })
          .catch(({ response }) => {
            setIsAgree(!isAgree);
            setProgress(0);
            return swal('Failed', response.data.message, 'error');
          });
      }
    });
  };

  const [selectedFile, setSelectedFile] = useState([]);
  const [rejectedFile, setRejectedFile] = useState([]);

  const multiple = false;

  const {
    acceptedFiles,
    fileRejections,
    getRootProps,
    getInputProps,
    isDragActive,
  } = useDropzone({
    accept: fileInfo.file_type || 'image/jpeg, image/png, application/pdf',
    multiple: multiple,
    maxFiles: 1,
    maxSize: Number(fileInfo.max_size) || 2000000,
    onDrop: acceptedFiles => {
      setSelectedFile(
        acceptedFiles.map(file =>
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          })
        )
      );
      setValue('file', multiple ? acceptedFiles : acceptedFiles[0]);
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
                <Button
                  size="sm"
                  onClick={() => {
                    if (pageNumber < numPages) setPageNumber(pageNumber + 1);
                  }}
                >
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

      {(fileInfo?.user_file?.locked_at || fileInfo?.user_file?.verified_at) && (
        <>
          {fileInfo?.user_file?.verified_at ? (
            <Alert status="success" my={2.5} rounded="xl" shadow="md">
              <AlertIcon />
              <Box>
                <Heading size="md" mb={1}>
                  Berkas Sudah Diperiksa
                </Heading>
                <Text>
                  <strong>Status:</strong> Terverifikasi/Diterima
                </Text>
                <Text>
                  <strong>No. WhatsApp:</strong> {fileInfo?.user_file?.whatsapp}
                </Text>
                <Text>
                  <strong>Waktu Verifikasi:</strong>{' '}
                  {dayjs(fileInfo?.user_file?.verified_at).format(
                    'DD MMMM YYYY - HH:mm'
                  )}
                </Text>
                <Text>
                  <strong>Verifikator:</strong>{' '}
                  {fileInfo?.user_file?.verificator?.name}
                </Text>
                <Box my={3} rounded="xl" fontSize="xx-small">
                  <QRCode
                    bgColor="transparent"
                    renderAs="svg"
                    value={fileInfo?.user_file?.file_url}
                    imageSettings={{
                      src: '/images/basic.png',
                      x: null,
                      y: null,
                      height: 24,
                      width: 24,
                    }}
                  />
                  Pindai untuk mendapatkan berkas terverifikasi.
                </Box>
                <Button
                  as="a"
                  size="sm"
                  colorScheme="green"
                  href={fileInfo?.user_file?.file_url}
                  leftIcon={<FaFileDownload />}
                >
                  Unduh Berkas Terverifikasi
                </Button>
              </Box>
            </Alert>
          ) : (
            <Alert status="warning" my={2.5} rounded="xl" shadow="md">
              <AlertIcon />
              <Box>
                <Heading size="md" mb={1}>
                  Menunggu Verifikasi
                </Heading>
                <Text mb={2}>
                  <strong>Status:</strong> Belum Diperiksa
                  <br />
                  <strong>No. WhatsApp:</strong> {fileInfo?.user_file?.whatsapp}
                  <br />
                  <strong>Waktu Kunci Berkas:</strong>{' '}
                  {dayjs(fileInfo?.user_file?.locked_at).format(
                    'DD MMMM YYYY - HH:mm'
                  )}
                </Text>
                <Button
                  as="a"
                  size="sm"
                  colorScheme="red"
                  href={fileInfo.user_file.file_url}
                  leftIcon={<FaFileDownload />}
                >
                  Unduh Berkas Terunggah
                </Button>
              </Box>
            </Alert>
          )}
        </>
      )}

      {!fileInfo?.user_file?.locked_at && !fileInfo?.user_file?.verified_at && (
        <>
          {fileInfo?.user_file?.checked_at &&
          !fileInfo?.user_file?.verified_at ? (
            <Alert status="error" my={2.5} rounded="xl" shadow="md">
              <AlertIcon />
              <Box>
                <Heading size="md" mb={1}>
                  Berkas Telah Diperiksa
                </Heading>
                <Text>
                  <strong>Status:</strong> Ditolak/Dikembalikan
                </Text>
                <Text>
                  <strong>No. WhatsApp:</strong> {fileInfo?.user_file?.whatsapp}
                </Text>
                <Text>
                  <strong>Waktu Pemeriksaan:</strong>{' '}
                  {dayjs(fileInfo?.user_file?.checked_at).format(
                    'DD MMMM YYYY - HH:mm'
                  )}
                </Text>
                <Text>
                  <strong>Verifikator:</strong>{' '}
                  {fileInfo?.user_file?.verificator?.name}
                </Text>
                <Text mb={3}>
                  <strong>Catatan:</strong> {fileInfo?.user_file?.message}
                </Text>
                <Button
                  as="a"
                  size="sm"
                  colorScheme="red"
                  href={fileInfo.user_file.file_url}
                  leftIcon={<FaFileDownload />}
                >
                  Unduh Berkas Terunggah
                </Button>
                <Text fontStyle="italic" mt={3}>
                  Silakan ulangi pemberkasan "{fileInfo.name}" dengan mengunggah
                  berkas yang memenuhi ketentuan.
                </Text>
              </Box>
            </Alert>
          ) : (
            <Alert status="warning" my={2.5} rounded="xl" shadow="md">
              <AlertIcon />
              <Text>
                Berkas yang telah diunggah <strong>tidak dapat diubah</strong>.
                Berkas dapat diubah hanya jika dinyatakan ditolak/dikembalikan
                (karena tidak memenuhi ketentuan) oleh Tim STA '18{' '}
                <strong>setelah dilakukan proses verifikasi</strong>.
              </Text>
            </Alert>
          )}

          <Flex as="form" flexDir="column" onSubmit={handleSubmit(onSubmit)}>
            {progress === 0 && (
              <>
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
                  <FormErrorMessage>
                    {errors.whatsapp?.message}
                  </FormErrorMessage>
                  <FormHelperText>
                    No. WhatsApp aktif diperlukan untuk menerima pemberitahuan
                    status berkas oleh Tim STA'18 dalam rangka mempermudah
                    jalannya verifikasi berkas.
                  </FormHelperText>
                </FormControl>
                <FormControl my={2.5} isRequired isInvalid={errors.file}>
                  <FormLabel>{fileInfo.name}</FormLabel>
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
                    <input type="file" {...getInputProps()} />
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
                          Seret dan jatuhkan berkas Anda di sini, atau klik
                          kotak ini.
                          <Text fontSize="xs">
                            <strong>Tipe Berkas:</strong>{' '}
                            {fileInfo.file_type ||
                              'Gambar (.JPG, .JPEG, .PNG), Dokumen (.PDF)'}
                            <br />
                            <strong>Ukuran Maksimal:</strong>{' '}
                            {fileInfo.max_size
                              ? fileInfo.max_size > 1000000
                                ? `${Number(
                                    fileInfo.max_size / 1000000
                                  ).toFixed(2)} MB`
                                : `${Number(fileInfo.max_size / 1000).toFixed(
                                    2
                                  )} KB`
                              : '2 MB'}
                          </Text>
                        </>
                      )}
                    </Box>
                  </Box>
                  <FormErrorMessage>{errors.file?.message}</FormErrorMessage>
                  <FormHelperText>
                    <strong>Ketentuan unggah berkas:</strong>
                    <br />
                    1. Berkas yang diunggah harus merupakan hasil pindai
                    menggunakan mesin <i>scanner</i>,{' '}
                    <strong>
                      tidak boleh menggunakan aplikasi <i>scanner</i>
                    </strong>{' '}
                    di <i>smartphone</i>.
                    <br />
                    2. KHUSUS <strong>Pas Foto</strong>, berkas yang diunggah
                    merupakan berkas <i>softfile</i> pas foto secara langsung,
                    bukan hasil pindai. 3. Berkas yang diunggah terdiri atas{' '}
                    {fileInfo.quantity}, dijadikan dalam satu berkas dengan tipe
                    yang tertera di atas (format penamaan tidak diatur).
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
              </>
            )}

            {progress > 0 && (
              <FormControl my={2.5}>
                <Progress hasStripe isAnimated value={progress} />
              </FormControl>
            )}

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
        </>
      )}
    </Flex>
  );
}

export default UploadFileForm;
