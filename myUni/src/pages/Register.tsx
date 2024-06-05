
import { Flex, Image, VStack } from '@chakra-ui/react';
import AuthForm from '../components/AuthForm';
import myUniLogo from "../assets/my_uni_logo.png";

const Register = () => (
    <VStack spacing={4}>
        <Flex w="100%" justify="flex-start" p={5}>
            <Image src={myUniLogo} alt='MyUniLogo' boxSize="50px" />
        </Flex>
        {/* Wehn we do not pass the isLogin prop then it means that Registration form should be shown */}
        <AuthForm />
    </VStack>
);

export default Register;