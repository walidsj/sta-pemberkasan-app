import { Box } from '@chakra-ui/layout';
import { Skeleton, SkeletonText } from '@chakra-ui/skeleton';

const PageSkeleton = () => {
  return (
    <Box>
      <Skeleton my={4} h={5} />
      <SkeletonText my={4} noOfLines={5} spacing={4} />
    </Box>
  );
};

export default PageSkeleton;
