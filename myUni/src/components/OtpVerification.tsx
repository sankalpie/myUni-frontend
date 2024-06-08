import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, Button, FormControl, FormLabel, Input, VStack, Heading, Text, Flex, Image } from '@chakra-ui/react';
import { useAuth } from '../hooks/useAuth';
import myUniLogo from "../assets/my_uni_logo.png";

const OtpVerification = () => {
    const [otp, setOtp] = useState('');
    const { verifyOtp } = useAuth();
    const location = useLocation();
    // when we call the register mutation function from AuthForm.tsx, it will navigate to /otp-verification route with email as part of its navigation state
    const { email } = location.state;

    const handleVerifyOtp = () => {
        verifyOtp({ email, otp });
    };

    return (
        <>
            <Flex w="100%" justify="flex-start" p={5}>
                <Image src={myUniLogo} alt='MyUniLogo' boxSize="50px" />
            </Flex>
            <Heading as="h1" size="lg" textAlign="center">Verify OTP</Heading>
            <Flex justify="center">
                <Box as="form" mt={5} mb={10} mr={5} ml={5} w={[300, 400, 500]} borderWidth={1} borderRadius="md" p={5}>
                    <VStack spacing={4}>
                        <Text>Please check your email for the OTP</Text>
                        <FormControl>
                            <FormLabel>OTP</FormLabel>
                            <Input
                                placeholder="Enter OTP"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                            />
                        </FormControl>
                        <Button colorScheme="blue" width="100%" onClick={handleVerifyOtp}>
                            Verify OTP
                        </Button>
                    </VStack>
                </Box>
            </Flex>
        </>
    );
};

export default OtpVerification;
