import { HStack, Image, Text, Box, Link } from '@chakra-ui/react';
import { useColorMode } from "../components/ui/color-mode"
import { Switch } from '@chakra-ui/react'; // v3 专用导入
import p1 from '../assets/hero.png';
import SearchInput from './SearchInput';

const Nav = () => {
    const { colorMode, toggleColorMode } = useColorMode();
  return (
    <HStack paddingLeft="20px" marginTop={2} marginBottom={3}>
      <Link href='/'
        width="250px"
        textDecoration="none"
          _hover={{ textDecoration: 'none', transform: 'none' }}
          _active={{ transform: 'none', color: 'inherit' }}
          _focus={{ boxShadow: 'none', outline: 'none' }}
      > 
      <Image src={p1} objectFit="cover" width="50px" height="50px" />
      <Text display="inline" width="200px" fontSize="20px" paddingTop="10px" marginLeft={3}>
      
         Game List
        </Text>
        </Link>
      
      <HStack width="100%">
        <Box width="70%">

        <SearchInput />
        </Box>
        <Box position="absolute" right="200px" marginLeft={6}>
          <Switch.Root
          checked={colorMode === 'light'}
            onChange={toggleColorMode}
          >
            <Switch.HiddenInput />
            <Switch.Control />
            <Switch.Label>Dark Mode</Switch.Label>
          </Switch.Root>
        </Box>
      </HStack>
    </HStack>
  );
};

export default Nav;