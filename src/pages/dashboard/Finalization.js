import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Heading, Text } from '@chakra-ui/layout';

const Finalization = () => {
  return (
    <DashboardLayout>
      <Helmet title="Finalisasi" />

      <Heading size="md" mb={4} fontWeight="bold">
        Finalisasi
      </Heading>

      <Text fontSize="sm" my={2}>
        Belum Tersedia.
      </Text>
    </DashboardLayout>
  );
};

export default Finalization;
