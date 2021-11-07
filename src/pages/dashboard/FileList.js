import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Heading, Text } from '@chakra-ui/layout';

const FileList = () => {
  return (
    <DashboardLayout>
      <Helmet title="Daftar Berkas" />

      <Heading size="md" mb={4} fontWeight="bold">
        Daftar Berkas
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

export default FileList;
