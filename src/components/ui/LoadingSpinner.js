import { Spinner, Flex, Text } from '@chakra-ui/react';

const LoadingSpinner = props => {
  return (
    <Flex alignItems="center" {...props}>
      <Spinner size="sm" />
      <Text ml={2} fontSize="sm">
        {props.text}
      </Text>
    </Flex>
  );
};

export default LoadingSpinner;
