import { Spinner, Flex, Text } from '@chakra-ui/react';

const LoadingSpinner = ({ text }) => {
  return (
    <Flex alignItems="center">
      <Spinner size="sm" />
      <Text ml={2} fontSize="sm">
        {text}
      </Text>
    </Flex>
  );
};

export default LoadingSpinner;
