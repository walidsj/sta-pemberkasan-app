import { Flex } from '@chakra-ui/layout';
import { Skeleton, SkeletonCircle } from '@chakra-ui/skeleton';

const SmallCardSkeleton = () => {
  return (
    <Flex
      direction="row"
      bg="white"
      shadow="md"
      rounded="xl"
      p={2}
      alignItems="center"
      my={2}
    >
      <Flex rounded="full" mr={2}>
        <SkeletonCircle h={9} w={9} />
      </Flex>
      <Flex direction="column" w="full">
        <Skeleton mb={1} h={3} />
        <Skeleton h={4} />
      </Flex>
    </Flex>
  );
};

export default SmallCardSkeleton;
