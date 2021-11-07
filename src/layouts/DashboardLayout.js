import { Box, Container } from '@chakra-ui/layout';
import Footer from '../components/Footer';
import TopNavbar from '../components/navbar/TopNavbar';

const DashboardLayout = ({ children }) => {
  return (
    <Box as="section" minH="100vh" bg="gray.50">
      <TopNavbar />
      <Container
        minH="calc(100vh - 110px)"
        display="flex"
        pt={{ base: 32, sm: 36 }}
        pb={10}
        flexDir="column"
        maxW="container.sm"
      >
        {children}
      </Container>
      <Footer />
    </Box>
  );
};

export default DashboardLayout;
