import { Button } from '@chakra-ui/button';
import { Container, Flex, Heading, Text } from '@chakra-ui/layout';
import Logo from '../components/ui/Logo';
import { FaFirefoxBrowser, FaInstagram, FaTelegram } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { Image } from '@chakra-ui/image';

const buttons = [
  {
    text: '@sta18pknstan',
    icon: <FaInstagram />,
    link: 'https://www.instagram.com/sta18pknstan',
  },
  {
    text: 'Portal Informasi STA 2018',
    icon: <FaTelegram />,
    link: 'https://t.me/sta18pknstan',
  },
  {
    text: 'sta18pknstan.com',
    icon: <FaFirefoxBrowser />,
    link: 'https://www.sta18pknstan.com',
  },
];

const AuthLayout = ({ children }) => {
  return (
    <Flex
      justifyContent={{ lg: 'center' }}
      alignItems={{ lg: 'center' }}
      backgroundImage="/images/bg.jpg"
      backgroundSize="cover"
      bgColor="red.800"
      minH="100vh"
    >
      <Container
        display="flex"
        flexDir="column"
        maxW="container.sm"
        py={{ base: 6, lg: 0 }}
        centerContent
      >
        <Flex
          display="flex"
          flexDir={{ base: 'column', md: 'row' }}
          boxShadow="lg"
          backgroundImage="/images/bg-auth-2.jpg"
          backgroundSize="cover"
          mx={6}
          mb={6}
          w={{ md: 'container.md' }}
          rounded="3xl"
          overflow="hidden"
        >
          <Flex flexDir="column" maxW={{ md: 'xs' }} p={8}>
            <Link to="/">
              <Flex color="white">
                <Logo color="white" mb={3} height={10} />
                <Flex flexDir="column">
                  <Heading size="md">Pemberkasan STA'18</Heading>
                  <Text fontSize="xs">Tahun Angkatan 2018</Text>
                </Flex>
              </Flex>
            </Link>
            <Heading
              size="md"
              color="white"
              display={{ base: 'none', md: 'block' }}
              fontStyle="italic"
              my={8}
            >
              Keberhasilan bukanlah milik orang yang pintar. Keberhasilan adalah
              kepunyaan mereka yang senantiasa berusaha.
              <br />
              <Text as="span" fontSize="sm">
                — B.J. Habibie
              </Text>
            </Heading>
            <Flex flexDir="column" display={{ base: 'none', md: 'block' }}>
              {buttons.map(({ text, icon, link }) => (
                <Button
                  key={text}
                  as="a"
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  w="full"
                  colorScheme="whiteAlpha"
                  size="sm"
                  boxShadow="md"
                  my={1.5}
                  leftIcon={icon}
                  rounded="xl"
                >
                  {text}
                </Button>
              ))}
            </Flex>
          </Flex>
          <Flex
            flexDir="column"
            w="full"
            p={8}
            bgColor="white"
            roundedLeft="3xl"
          >
            {children}
          </Flex>
        </Flex>
        <Text fontSize="xs" color="white" textAlign="center" mb={3}>
          © {new Date().getFullYear()}{' '}
          <a
            href="https://www.sta18pknstan.com"
            target="_blank"
            rel="noreferrer"
          >
            <strong>STA'18</strong>
          </a>
          . Hak cipta dilindungi oleh Undang-Undang.
        </Text>
        <a href="https://www.walid.id" target="_blank" rel="noreferrer">
          <Image
            src="https://assets.walid.id/api/v1/svg/badges/1.svg?bgColor=ffffff"
            height={6}
          />
        </a>
      </Container>
    </Flex>
  );
};

export default AuthLayout;
