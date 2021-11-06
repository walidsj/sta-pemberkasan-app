import { Image } from '@chakra-ui/react';

const Logo = props => {
  return (
    <Image
      src="/images/logo-white.png"
      height={props.height || 10}
      {...props}
    />
  );
};

export default Logo;
