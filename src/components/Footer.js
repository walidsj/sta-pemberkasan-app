import { Image } from '@chakra-ui/image';
import { Box, Container, Text } from '@chakra-ui/layout';

const Footer = () => {
  return (
    <Box
      bgColor="red.800"
      backgroundImage="/images/bg.jpg"
      backgroundSize="cover"
      color="white"
      boxShadow="lg"
      w="full"
      borderTopRadius="3xl"
    >
      <Container maxW="container.sm" py={3} fontSize="sm">
        <Text fontSize="sm" mb={3}>
          Situs informasi dan verifikasi pemberkasan (Siber) ini dikelola oleh
          Tim Huminfokom dan Tim Penempatan & Pemberkasan STA '18.{' '}
          <strong>
            Sangat disarankan untuk membuka situs ini melalui <i>desktop</i>{' '}
            dengan peramban Chrome atau Safari terbaru.
          </strong>
        </Text>
        <Text fontSize="xs" mb={3}>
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
    </Box>
  );
};

export default Footer;
