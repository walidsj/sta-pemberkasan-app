import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Heading, Text } from '@chakra-ui/layout';

const FileUpload = () => {
  return (
    <DashboardLayout>
      <Helmet title="Daftar Berkas" />

      <Heading size="md" mb={4} fontWeight="bold">
        Unggah Berkas
      </Heading>

      <Text fontSize="sm" my={2}>
        Belum Tersedia.
      </Text>
    </DashboardLayout>
  );
};

export default FileUpload;
