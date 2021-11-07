import { Button, IconButton } from '@chakra-ui/button';
import { FormControl, FormErrorMessage } from '@chakra-ui/form-control';
import {
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
} from '@chakra-ui/input';
import { Flex, Heading, Text } from '@chakra-ui/layout';
import AuthLayout from '../../layouts/AuthLayout';
import { Helmet } from 'react-helmet';
import { useForm } from 'react-hook-form';
import { object, string } from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import authService from '../../services/authService';
import { userState } from '../../stores/user';
import { useSetRecoilState } from 'recoil';
import { useHistory, useLocation } from 'react-router-dom';
import swal from 'sweetalert';
import { useState } from 'react';
import { FaEnvelope, FaEye, FaEyeSlash, FaLock } from 'react-icons/fa';
import Icon from '@chakra-ui/icon';
import jwtDecode from 'jwt-decode';

const Login = () => {
  // get URL params redirect
  const location = useLocation();
  const redirectURI = new URLSearchParams(location.search);

  const router = useHistory();
  const setUser = useSetRecoilState(userState);

  const [isShow, setIsShow] = useState();

  // validation form
  const schema = object().shape({
    email: string()
      .required('Alamat surel harus diisi.')
      .email('Alamat surel tidak valid.')
      .max(60, 'Alamat surel maksimal 60 karakter.'),
    password: string().required('Kata sandi harus diisi.'),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
  });

  const onSubmit = async values => {
    await authService
      .login(values)
      .then(({ token }) => {
        setUser({ ...jwtDecode(token), token });
        localStorage.setItem('token', token);
        return router.push(
          `${redirectURI.get('redirectpath')}${
            redirectURI.get('redirectquery')
              ? `?${redirectURI.get('redirectquery')}`
              : ''
          }`
        );
      })
      .catch(({ response }) => {
        return swal('Failed', response.data.message, 'error');
      });
  };

  return (
    <AuthLayout>
      <Helmet title="Masuk" />

      <Heading size="lg">Masuk</Heading>

      <Text mb={6}>Silakan masuk ke akun STA'18</Text>

      <Flex as="form" flexDir="column" onSubmit={handleSubmit(onSubmit)}>
        <FormControl my={2.5} isRequired isInvalid={errors.email}>
          <InputGroup size="lg">
            <InputLeftElement pointerEvents="none" children={<FaEnvelope />} />
            <Input
              {...register('email')}
              type="email"
              rounded="xl"
              placeholder="Alamat Surel"
            />
          </InputGroup>
          <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
        </FormControl>
        <FormControl my={2.5} isRequired isInvalid={errors.password}>
          <InputGroup size="lg">
            <InputLeftElement pointerEvents="none" children={<FaLock />} />
            <Input
              {...register('password')}
              type={isShow ? 'text' : 'password'}
              rounded="xl"
              placeholder="Kata Sandi"
            />
            <InputRightElement>
              <IconButton
                icon={<Icon as={isShow ? FaEyeSlash : FaEye} fontSize="20px" />}
                onClick={() => setIsShow(!isShow)}
                bgColor="transparent"
                _hover={{ bgColor: 'transparent' }}
              />
            </InputRightElement>
          </InputGroup>
          <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
        </FormControl>
        <FormControl my={2.5}>
          <Button
            size="lg"
            w="full"
            type="submit"
            colorScheme="red"
            boxShadow="lg"
            isLoading={isSubmitting}
            rounded="xl"
          >
            Masuk
          </Button>
        </FormControl>
      </Flex>

      <FormControl mt={6} mb={3} fontSize="sm">
        Belum memiliki akun? <strong>Pendaftaran telah ditutup</strong>.
      </FormControl>
    </AuthLayout>
  );
};

export default Login;
