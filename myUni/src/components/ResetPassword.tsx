import { useState } from 'react';
import { Box, Button, FormControl, FormLabel, Input, VStack, Heading, Image, Flex, InputRightElement, IconButton, InputGroup } from '@chakra-ui/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import myUniLogo from "../assets/my_uni_logo.png";
import useTogglePassword from '../hooks/useTogglePassword';
import { ViewIcon, ViewOffIcon } from '@chakra-ui/icons';

const ResetPassword = () => {
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    // here we use 2 password fields
    const { visibilities, toggleVisibility } = useTogglePassword(2); 
    const { resetPassword } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    //when we click "Send Reset OTP" in the ForgotPassword.tsx, it will navigate to ResetPassword.tsx with email in the navigation state
    const { email } = location.state;

    const handleSubmit = async () => {
        if (newPassword !== confirmNewPassword) {
            alert("Passwords do not match");
            return;
        }
        await resetPassword({ email, otp, newPassword });
        navigate('/login');
    };

    return (
        <>
            <Flex w="100%" justify="flex-start" p={5}>
                <Image src={myUniLogo} alt='MyUniLogo' boxSize="50px" />
            </Flex>
            <Heading as="h1" size="lg" textAlign="center">Create New Password</Heading>
            <Flex justify="center">
                <Box as="form" mt={5} mb={10} mr={5} ml={5} w={[300, 400, 500]} borderWidth={1} borderRadius="md" p={5} onSubmit={(e:React.FormEvent) => { e.preventDefault(); handleSubmit(); }}>
                    <VStack spacing={4}>
                        <FormControl>
                            <FormLabel>OTP</FormLabel>
                            <Input
                                placeholder="Enter OTP"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                            />
                        </FormControl>
                        <FormControl>
                            <FormLabel>New Password</FormLabel>
                            <InputGroup>
                                <Input
                                    placeholder="Enter New Password"
                                    type={visibilities[0] ? 'text' : 'password'}
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                />
                                <InputRightElement>
                                    <IconButton
                                        aria-label={visibilities[0] ? "Hide password" : "Show password"}
                                        icon={visibilities[0] ? <ViewOffIcon /> : <ViewIcon />}
                                        onClick={() => toggleVisibility(0)}
                                        variant="ghost"
                                    />
                                </InputRightElement>
                            </InputGroup>
                        </FormControl>
                        <FormControl>
                            <FormLabel>Re-Enter Password</FormLabel>
                            <InputGroup>
                                <Input
                                    placeholder="Re-Enter Same Password"
                                    type={visibilities[1] ? 'text' : 'password'}
                                    value={confirmNewPassword}
                                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                                />
                                <InputRightElement>
                                    <IconButton
                                        aria-label={visibilities[1] ? "Hide password" : "Show password"}
                                        icon={visibilities[1] ? <ViewOffIcon /> : <ViewIcon />}
                                        onClick={() => toggleVisibility(1)}
                                        variant="ghost"
                                    />
                                </InputRightElement>
                            </InputGroup>
                        </FormControl>
                        <Button colorScheme="blue" width="100%" type="submit" isDisabled={newPassword !== confirmNewPassword}>
                            Reset Password
                        </Button>
                    </VStack>
                </Box>
            </Flex>
        </>
    );
};

export default ResetPassword;
