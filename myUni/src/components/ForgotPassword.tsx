import { useState } from 'react';
import { Box, Button, FormControl, Input, VStack, Heading, Text, Flex, Image, Divider } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import myUniLogo from "../assets/my_uni_logo.png";

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const { forgotPassword } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async () => {
        await forgotPassword(email);
        navigate('/reset-password', { state: { email } });
    };

    return (
        <>
            <Flex w="100%" justify="flex-start" p={5}>
                <Image src={myUniLogo} alt='MyUniLogo' boxSize="50px" />
            </Flex>
            <Heading as="h1" size="lg" textAlign="center">Forgot Password</Heading>
            <Flex justify="center">
                <Box as="form" onSubmit={(e: React.FormEvent) => { e.preventDefault(); handleSubmit(); }} mt={5} mb={10} mr={5} ml={5} w={[300, 400, 500]} p={5} borderWidth={1} borderRadius="md">
                    <VStack spacing={4}>
                        <Heading as="h2" size="md" textAlign="center">Password Recovery</Heading>
                        <Divider />
                        <Text textAlign="center">Enter your email for changing password and follow the instructions.</Text>
                        <FormControl>
                            <Input
                                placeholder="Enter Email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </FormControl>
                        <Button colorScheme="blue" width="100%" type="submit">
                            Send Reset OTP
                        </Button>
                    </VStack>
                </Box>
            </Flex>
        </>
    );
};

export default ForgotPassword;
