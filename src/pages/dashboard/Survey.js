import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Divider, Flex, Heading, Text } from '@chakra-ui/layout';
import {
  Alert,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@chakra-ui/alert';
import { FormControl, FormErrorMessage } from '@chakra-ui/form-control';
import { Select } from '@chakra-ui/select';
import { Button } from '@chakra-ui/button';
import { Checkbox } from '@chakra-ui/checkbox';
import { Suspense, useState } from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { agenciesListState } from '../../stores/agencies';
import swal from 'sweetalert';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { object, string, ref } from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { userState, userSurveyState } from '../../stores/user';
import surveyAgenciesService from '../../services/surveyAgenciesService';
import { Table, Tbody, Td, Th, Tr } from '@chakra-ui/table';
import { Skeleton, SkeletonText } from '@chakra-ui/skeleton';

const schema = object().shape({
  first_agency_id: string()
    .required('Pilihan pertama harus diisi.')
    .notOneOf(
      [ref('second_agency_id'), ref('third_agency_id')],
      'Pilihan tidak boleh sama satu sama lainnya.'
    ),
  second_agency_id: string()
    .required('Pilihan kedua harus diisi.')
    .notOneOf(
      [ref('first_agency_id'), ref('third_agency_id')],
      'Pilihan tidak boleh sama satu sama lainnya.'
    ),
  third_agency_id: string()
    .required('Pilihan ketiga harus diisi.')
    .notOneOf(
      [ref('first_agency_id'), ref('second_agency_id')],
      'Pilihan tidak boleh sama satu sama lainnya.'
    ),
});

const Survey = () => {
  return (
    <DashboardLayout>
      <Helmet title="Isi Survei" />

      <Suspense
        fallback={
          <>
            <Skeleton my={2} h={5} />
            <SkeletonText mt="4" noOfLines={4} spacing="4" />
          </>
        }
      >
        <SurveyForm />
      </Suspense>
    </DashboardLayout>
  );
};

const SurveyForm = () => {
  const user = useRecoilValue(userState);
  const [userSurvey, setUserSurvey] = useRecoilState(userSurveyState);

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
      title: 'Apakah data yang Anda isi sudah benar?',
      icon: 'warning',
      dangerMode: true,
      buttons: ['Batal', 'Ya, Sudah Benar.'],
    }).then(async value => {
      if (value)
        await surveyAgenciesService
          .save(values, user.token)
          .then(({ data, message }) => {
            setUserSurvey(data);
            return swal('Berhasil', message, 'success');
          })
          .catch(({ response }) => {
            return swal('Failed', response.data.message, 'error');
          });
    });
  };

  if (!userSurvey)
    return (
      <>
        <Heading size="md" mb={4} fontWeight="bold">
          Isi Survei
        </Heading>

        <Alert status="warning" mb={3} rounded="xl" shadow="md">
          <AlertIcon />
          <Text>
            Survei ini bersifat <strong>wajib</strong> dan{' '}
            <strong>hanya dapat diisi satu kali</strong> sebelum mengisi
            kelengkapan berkas.
          </Text>
        </Alert>

        <Flex
          direction="column"
          bg="white"
          shadow="md"
          rounded="xl"
          p={3}
          my={2}
        >
          <Heading size="md">Instansi Pilihan</Heading>

          <Text mb={2.5}>
            Silakan instansi pilihan Anda saat <i>polling</i> penempatan Biro
            SDM.
          </Text>

          <Suspense
            fallback={
              <>
                <Skeleton my={2} h={4} />
                <Skeleton my={2} h={4} />
                <Skeleton my={2} h={4} />
              </>
            }
          >
            <Flex as="form" flexDir="column" onSubmit={handleSubmit(onSubmit)}>
              <FormControl
                my={2.5}
                isRequired
                isInvalid={errors.first_agency_id}
              >
                <Select
                  {...register('first_agency_id')}
                  bg="white"
                  rounded="xl"
                  placeholder="-- Pilihan Pertama --"
                >
                  <AgenciesList />
                </Select>
                <FormErrorMessage>
                  {errors.first_agency_id?.message}
                </FormErrorMessage>
              </FormControl>
              <FormControl
                my={2.5}
                isRequired
                isInvalid={errors.second_agency_id}
              >
                <Select
                  {...register('second_agency_id')}
                  bg="white"
                  rounded="xl"
                  placeholder="-- Pilihan Kedua --"
                >
                  <AgenciesList />
                </Select>
                <FormErrorMessage>
                  {errors.second_agency_id?.message}
                </FormErrorMessage>
              </FormControl>
              <FormControl
                my={2.5}
                isRequired
                isInvalid={errors.third_agency_id}
              >
                <Select
                  {...register('third_agency_id')}
                  bg="white"
                  rounded="xl"
                  placeholder="-- Pilihan Ketiga --"
                >
                  <AgenciesList />
                </Select>
                <FormErrorMessage>
                  {errors.third_agency_id?.message}
                </FormErrorMessage>
              </FormControl>
              <FormControl my={2.5}>
                <Checkbox
                  colorScheme="green"
                  onChange={() => setIsAgree(!isAgree)}
                >
                  Saya telah mengisi survei ini dengan data yang
                  sebenar-benarnya saat <i>polling</i> penempatan Biro SDM dan
                  bersedia bertanggungjawab apabila di kemudian hari data yang
                  saya isikan terbukti tidak benar.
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
                  Simpan
                </Button>
              </FormControl>
            </Flex>
          </Suspense>
        </Flex>
      </>
    );

  return (
    <Alert
      status="success"
      variant="subtle"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      textAlign="center"
      rounded="xl"
      shadow="md"
    >
      <AlertIcon boxSize={10} mr={0} />
      <AlertTitle mt={4} mb={1} fontSize="lg">
        Jawaban survei Anda telah disimpan
      </AlertTitle>
      <AlertDescription maxWidth="sm">
        Terima kasih sudah berpartisipasi dalam survei ini.
      </AlertDescription>
      <Divider borderColor="green.200" my={4} />
      <AlertDescription
        fontSize="sm"
        maxWidth="sm"
        textAlign="left"
        minW="full"
      >
        <Text as="strong" fontSize="md">
          Jawaban Anda:
        </Text>
        <Table variant="simple" size="sm">
          <Tbody>
            <Tr>
              <Th>Pilihan Pertama</Th>
              <Td>{userSurvey.first_agency.name}</Td>
            </Tr>
            <Tr>
              <Th>Pilihan Kedua</Th>
              <Td>{userSurvey.second_agency.name}</Td>
            </Tr>
            <Tr>
              <Th>Pilihan Ketiga</Th>
              <Td>{userSurvey.third_agency.name}</Td>
            </Tr>
          </Tbody>
        </Table>
      </AlertDescription>
    </Alert>
  );
};

const AgenciesList = () => {
  const agenciesList = useRecoilValue(agenciesListState);

  return agenciesList.map(({ id, name }) => (
    <option key={id} value={id}>
      {name}
    </option>
  ));
};

export default Survey;
