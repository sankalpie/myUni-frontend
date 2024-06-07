import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, Button, FormControl, FormLabel, Input, VStack, Heading, Text } from '@chakra-ui/react';
import { useAuth } from '../hooks/useAuth';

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
        <Box as="form" mt={5} mb={10} mr={5} ml={5} w={[300, 400, 500]}>
            <VStack spacing={4}>
                <Heading>Verify OTP</Heading>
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
    );
};

export default OtpVerification;
