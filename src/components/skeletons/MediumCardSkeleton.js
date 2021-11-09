import { Flex } from '@chakra-ui/layout';
import { Skeleton, SkeletonCircle } from '@chakra-ui/skeleton';

const MediumCardSkeleton = () => {
  return (
    <Flex
      direction="row"
      bg="white"
      shadow="md"
      rounded="xl"
      p={3}
      alignItems="center"
      my={2}
    >
      <Flex rounded="full" mr={2}>
        <SkeletonCircle h={10} w={10} />
      </Flex>
      <Flex direction="column" w="full">
        <Skeleton mb={1} h={4} />
        <Skeleton h={4} />
      </Flex>
    </Flex>
  );
};

export default MediumCardSkeleton;
