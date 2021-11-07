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
        Silakan menghubungi{' '}
        <Text
          as="a"
          fontWeight="bold"
          color="red.700"
          href="https://wa.me/6285157626557"
        >
          administrator
        </Text>{' '}
        jika terdapat data yang kurang tepat.
      </Text>
    </DashboardLayout>
  );
};

export default Finalization;
