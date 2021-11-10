import { Box, Flex } from '@chakra-ui/layout';
import { Skeleton, SkeletonText } from '@chakra-ui/skeleton';

const PagePhotoSkeleton = () => {
  return (
    <Box>
      <Skeleton my={4} h={5} />
      <SkeletonText my={4} noOfLines={4} spacing={4} />
      <Flex direction="row" my={3}>
        <Skeleton mr={2} h={36} w={20} />
        <Skeleton ml={2} h={36} w={20} />
      </Flex>
    </Box>
  );
};

export default PagePhotoSkeleton;
