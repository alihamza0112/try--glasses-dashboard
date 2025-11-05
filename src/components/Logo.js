import Image from 'next/image';

const Logo = ({ size = 32 }) => (
  <Image src="/logoFace.png" alt="Logo" width={size} height={size} priority />
);

export default Logo; 