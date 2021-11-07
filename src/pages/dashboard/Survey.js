import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Flex, Heading, Text } from '@chakra-ui/layout';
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
import { useEffect, useState } from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import { agenciesState } from '../../stores/agencies';
import agenciesService from '../../services/agenciesService';
import swal from 'sweetalert';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { object, string, ref } from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { userState, userSurveyAgencyState } from '../../stores/user';
import surveyAgenciesService from '../../services/surveyAgenciesService';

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
  const user = useRecoilValue(userState);

  const [agenciesList, setAgenciesList] = useRecoilState(agenciesState);
  const [userSurveyAgency, setUserSurveyAgency] = useRecoilState(
    userSurveyAgencyState
  );

  const [loading, setLoading] = useState('');

  useEffect(() => {
    const fetchAgenciesList = async () => {
      setLoading('Memuat Instansi...');
      await agenciesService
        .getAll()
        .then(({ data }) => {
          setAgenciesList(data);
          setLoading('');
        })
        .catch(({ response }) => {
          setLoading(response.data.message);
          return swal('Failed', response.data.message, 'error');
        });
    };

    const fetchUserSurveyAgency = async () => {
      setLoading('Memeriksa Jawaban Survei...');
      await surveyAgenciesService.me(user.token).then(({ data }) => {
        setUserSurveyAgency(data);
        localStorage.setItem('survey', JSON.stringify(data));
        setLoading('');
      });
    };

    if (!userSurveyAgency)
      return fetchUserSurveyAgency().catch(() => {
        setLoading('');
        if (!agenciesList.length) fetchAgenciesList();
      });
  }, [setAgenciesList, userSurveyAgency, setUserSurveyAgency, user.token]);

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
            setUserSurveyAgency(data);
            localStorage.setItem('survey', JSON.stringify(data));
            return swal('Berhasil', message, 'success');
          })
          .catch(({ response }) => {
            return swal('Failed', response.data.message, 'error');
          });
    });
  };

  return (
    <DashboardLayout>
      <Helmet title="Isi Survei" />

      {!userSurveyAgency && (
        <>
          <Heading size="md" mb={4} fontWeight="bold">
            Isi Survei
          </Heading>

          <Alert status="warning" mb={3} rounded="xl" shadow="md">
            <AlertIcon />
            <Text>
              Survei ini bersifat{' '}
              <strong>wajib dan hanya dapat diisi satu kali</strong> sebelum
              mengisi kelengkapan berkas.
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
              Isi instansi pilihan Anda saat polling penempatan Biro SDM.
            </Text>

            {loading && !agenciesList.length && (
              <LoadingSpinner text={loading} />
            )}

            {!loading && agenciesList.length > 0 && (
              <Flex
                as="form"
                flexDir="column"
                onSubmit={handleSubmit(onSubmit)}
              >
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
                    {agenciesList.map(({ id, name }) => (
                      <option key={id} value={id}>
                        {name}
                      </option>
                    ))}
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
                    {agenciesList.map(({ id, name }) => (
                      <option key={id} value={id}>
                        {name}
                      </option>
                    ))}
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
                    {agenciesList.map(({ id, name }) => (
                      <option key={id} value={id}>
                        {name}
                      </option>
                    ))}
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
                    sebenar-benarnya saat polling penempatan Biro SDM dan saya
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
            )}
          </Flex>
        </>
      )}

      {userSurveyAgency && (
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
        </Alert>
      )}
    </DashboardLayout>
  );
};

export default Survey;
