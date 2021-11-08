import { Spinner, Flex, Text } from '@chakra-ui/react';

const LoadingSpinner = props => {
  return (
    <Flex alignItems="center" {...props}>
      <Spinner thickness={3} emptyColor="gray.200" color="red.800" />
      <Text ml={2}>{props.text}</Text>
    </Flex>
  );
};

export default LoadingSpinner;
