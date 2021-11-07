import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Flex, Heading, Text } from '@chakra-ui/layout';
import { Alert, AlertIcon } from '@chakra-ui/alert';
import { FormControl, FormErrorMessage } from '@chakra-ui/form-control';
import { Select } from '@chakra-ui/select';
import { Button } from '@chakra-ui/button';
import { Checkbox } from '@chakra-ui/checkbox';
import { useEffect, useState } from 'react';
import { useRecoilState } from 'recoil';
import { agenciesState } from '../../stores/agencies';
import agenciesService from '../../services/agenciesService';
import swal from 'sweetalert';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const Survey = () => {
  const [agenciesList, setAgenciesList] = useRecoilState(agenciesState);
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

    if (!agenciesList.length) return fetchAgenciesList();
  }, [setAgenciesList, agenciesList.length]);

  const [isAgree, setIsAgree] = useState(false);

  return (
    <DashboardLayout>
      <Helmet title="Isi Survei" />

      <Heading size="md" mb={4} fontWeight="bold">
        Isi Survei
      </Heading>

      <Alert status="warning" mb={3} rounded="xl" shadow="md">
        <AlertIcon />
        Survei ini bersifat wajib sebelum mengisi kelengkapan berkas.
      </Alert>

      <Flex direction="column" bg="white" shadow="md" rounded="xl" p={3} my={2}>
        <Heading size="md">Instansi Pilihan</Heading>

        <Text mb={2.5}>
          Isi instansi pilihan Anda saat polling penempatan Biro SDM.
        </Text>

        {loading && !agenciesList.length && <LoadingSpinner text={loading} />}

        {!loading && agenciesList.length > 0 && (
          <Flex as="form" flexDir="column">
            <FormControl my={2.5} isRequired>
              <Select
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
              <FormErrorMessage>error</FormErrorMessage>
            </FormControl>
            <FormControl my={2.5} isRequired>
              <Select bg="white" rounded="xl" placeholder="-- Pilihan Kedua --">
                {agenciesList.map(({ id, name }) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </Select>
              <FormErrorMessage>error</FormErrorMessage>
            </FormControl>
            <FormControl my={2.5} isRequired>
              <Select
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
              <FormErrorMessage>error</FormErrorMessage>
            </FormControl>
            <FormControl my={2.5}>
              <Checkbox
                colorScheme="green"
                onChange={() => setIsAgree(!isAgree)}
              >
                Saya telah mengisi survei ini dengan data yang sebenar-benarnya
                saat polling penempatan Biro SDM dan saya bersedia
                bertanggungjawab apabila di kemudian hari data yang saya isikan
                terbukti tidak benar.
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
              >
                Simpan
              </Button>
            </FormControl>
          </Flex>
        )}
      </Flex>
    </DashboardLayout>
  );
};

export default Survey;
