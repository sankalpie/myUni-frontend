import { Flex, Image, VStack } from '@chakra-ui/react';
import AuthForm from '../components/AuthForm';
import myUniLogo from "../assets/my_uni_logo.png";

const Login = () => (
    <VStack spacing={4}>
        <Flex w="100%" justify="flex-start" p={5}>
            <Image src={myUniLogo} alt='MyUniLogo' boxSize="50px" />
        </Flex>
        {/* when we pass the isLogin prop, it means that the Login form and it's content should be displayed */}
        <AuthForm isLogin />
    </VStack>
);

export default Login;