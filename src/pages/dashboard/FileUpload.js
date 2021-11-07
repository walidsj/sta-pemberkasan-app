import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Heading } from '@chakra-ui/layout';

const FileUpload = () => {
  return (
    <DashboardLayout>
      <Helmet title="Daftar Berkas" />

      <Heading size="md" mb={4} fontWeight="bold">
        Unggah Berkas
      </Heading>
    </DashboardLayout>
  );
};

export default FileUpload;
