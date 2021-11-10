import Logo from '../ui/Logo';
import { Box, Container, Flex, Grid, Heading, Text } from '@chakra-ui/layout';
import LogoutButton from '../ui/LogoutButton';
import Icon from '@chakra-ui/icon';
import {
  FaCheckSquare,
  FaFileAlt,
  FaFileUpload,
  FaNewspaper,
  FaUser,
} from 'react-icons/fa';
import { NavLink, Link } from 'react-router-dom';
import { userState } from '../../stores/user';
import { useRecoilValue } from 'recoil';

const TopNavbar = () => {
  const user = useRecoilValue(userState);

  return (
    <Box
      boxShadow="lg"
      zIndex={1000}
      position="fixed"
      w="full"
      borderBottomRadius="3xl"
      overflow="hidden"
      bgColor="white"
    >
      <Box
        boxShadow="md"
        color="white"
        bgColor="red.800"
        backgroundImage="/images/bg.jpg"
        backgroundSize="cover"
        borderBottomRadius="3xl"
      >
        <Container
          color="white"
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          maxW="container.sm"
          py={1}
        >
          <Flex dir="column" as={Link} to="/" alignItems="center">
            <Logo height={8} />
            <Flex flexDir="column">
              <Heading size="sm">Siber STA'18</Heading>
              <Text fontSize="xs">Tahun Angkatan 2018</Text>
            </Flex>
          </Flex>
          <Flex alignItems="center" justifyContent="end">
            <Text textAlign="right" display={{ base: 'none', sm: 'inline' }}>
              {user.name.split(' ').length > 1
                ? user.name.split(' ')[0] + ' ' + user.name.split(' ')[1]
                : user.name}
            </Text>
            <Text
              fontSize="sm"
              textAlign="right"
              display={{ base: 'inline', sm: 'none' }}
            >
              {user.name.split(' ').length > 1
                ? user.name.split(' ')[0]
                : user.name}
            </Text>
            <LogoutButton />
          </Flex>
        </Container>
      </Box>
      <Box>
        <Container
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          maxW="container.sm"
          py={2}
        >
          <Grid w="full" templateColumns="repeat(5, 1fr)" gridGap="20px">
            <NavLink exact to="/" activeStyle={{ color: '#822727' }}>
              <Flex
                cursor="pointer"
                direction="column"
                justifyContent="center"
                alignItems="center"
                gridGap="4px"
              >
                <Icon as={FaUser} fontSize="md" />
                <Text fontSize="xs" textAlign="center">
                  <Text as="span" display={{ base: 'none', sm: 'inline' }}>
                    Data{' '}
                  </Text>
                  Profil
                </Text>
              </Flex>
            </NavLink>
            <NavLink to="/isi-survei" activeStyle={{ color: '#822727' }}>
              <Flex
                cursor="pointer"
                direction="column"
                justifyContent="center"
                alignItems="center"
                gridGap="4px"
              >
                <Icon as={FaFileAlt} fontSize="md" />
                <Text fontSize="xs" textAlign="center">
                  <Text as="span" display={{ base: 'none', sm: 'inline' }}>
                    Isi{' '}
                  </Text>
                  Survei
                </Text>
              </Flex>
            </NavLink>
            <NavLink to="/pengumuman" activeStyle={{ color: '#822727' }}>
              <Flex
                cursor="pointer"
                direction="column"
                justifyContent="center"
                alignItems="center"
                gridGap="4px"
              >
                <Icon as={FaNewspaper} fontSize="md" />
                <Text fontSize="xs" textAlign="center">
                  Pengumuman
                </Text>
              </Flex>
            </NavLink>
            <NavLink to="/unggah-berkas" activeStyle={{ color: '#822727' }}>
              <Flex
                cursor="pointer"
                direction="column"
                justifyContent="center"
                alignItems="center"
                gridGap="4px"
              >
                <Icon as={FaFileUpload} fontSize="md" />
                <Text fontSize="xs" textAlign="center">
                  Unggah
                  <Text as="span" display={{ base: 'none', sm: 'inline' }}>
                    {' '}
                    Berkas
                  </Text>
                </Text>
              </Flex>
            </NavLink>
            <NavLink to="/finalisasi" activeStyle={{ color: '#822727' }}>
              <Flex
                cursor="pointer"
                direction="column"
                justifyContent="center"
                alignItems="center"
                gridGap="4px"
              >
                <Icon as={FaCheckSquare} fontSize="md" />
                <Text fontSize="xs" textAlign="center">
                  Finalisasi
                </Text>
              </Flex>
            </NavLink>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default TopNavbar;
