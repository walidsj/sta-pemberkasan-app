import DashboardLayout from '../../layouts/DashboardLayout';
import { Helmet } from 'react-helmet';
import { Heading } from '@chakra-ui/layout';
import { filesState } from '../../stores/files';
import { useRecoilState } from 'recoil';
import { useEffect, useState } from 'react';
import swal from 'sweetalert';
import filesService from '../../services/filesService';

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
