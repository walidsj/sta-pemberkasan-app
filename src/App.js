import { ChakraProvider } from '@chakra-ui/react';
import { Router } from './routes';
import { Helmet } from 'react-helmet';
import { RecoilRoot } from 'recoil';
import '@fontsource/archivo/latin-400.css';
import '@fontsource/archivo/latin-600.css';
import '@fontsource/archivo/latin-800.css';
import theme from './theme';

function App() {
  return (
    <RecoilRoot>
      <ChakraProvider theme={theme}>
        <Helmet
          defaultTitle="Pemberkasan STA'18"
          titleTemplate="%s - Pemberkasan STA'18"
        />
        <Router />
      </ChakraProvider>
    </RecoilRoot>
  );
}

export default App;
