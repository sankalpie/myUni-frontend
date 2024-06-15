import { Box, Button, Input, VStack, Heading, HStack, Text, Divider, Image, FormControl, FormLabel, InputGroup, InputRightElement, IconButton } from '@chakra-ui/react';
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import { useState, FormEvent } from 'react';
import { useAuth } from '../hooks/useAuth';
import "../styles/AuthForm.css";
import gicon from "../assets/Google__G__logo.svg.png";
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import useTogglePassword from '../hooks/useTogglePassword';

//import for lingui
import { Trans } from '@lingui/macro';

interface AuthFormProps {
    isLogin?: boolean;
}

const AuthForm = ({ isLogin }: AuthFormProps) => {
    const { login, register } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    // by default it will allow only 1 password field
    const { visibilities, toggleVisibility } = useTogglePassword();
    const navigate = useNavigate();

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (isLogin) {
            login({ email, password });
        } else {
            register({ firstName, lastName, email, password });
        }
    };

    return (
        <Box className='auth-form-container' as="form" onSubmit={handleSubmit} mt={5} mb={10} mr={5} ml={5} w={[300, 400, 500]}>
            <VStack spacing={4}>
                <Heading className='auth-form-heading'>{isLogin ? <Trans>Sign In</Trans> : <Trans>Create an Account</Trans> }</Heading>
                <Button
                    as="a"
                    href="http://localhost:3000/auth/google"
                    leftIcon={<Box as='span' className='google-icon'><Image src={gicon} alt="Google Icon" boxSize="20px" /></Box>}
                    width="100%"
                >
                    Sign {isLogin ? 'In' : 'Up'} with Google
                </Button>
                <Box className='auth-form-divider'>
                    <Divider />
                    <Text as="span" className='divider-text'>OR</Text>
                    <Divider />
                </Box>
                {!isLogin && (
                    <HStack spacing={4} width="100%">
                        <FormControl>
                            <FormLabel>First Name</FormLabel>
                            <Input
                                placeholder="Enter First Name"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                            />
                        </FormControl>
                        <FormControl>
                            <FormLabel>Last Name</FormLabel>
                            <Input
                                placeholder="Enter Last Name"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                            />
                        </FormControl>
                    </HStack>
                )}
                <FormControl>
                    <FormLabel>Email</FormLabel>
                    <Input
                        placeholder="Enter Email Address"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </FormControl>
                <FormControl>
                    <FormLabel>Password</FormLabel>
                    <InputGroup>
                        <Input
                            placeholder="Enter Password"
                            type={visibilities[0] ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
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
                <Button type="submit" colorScheme='blue' width="100%">{isLogin ? 'Login' : 'Register'}</Button>
                {isLogin && (
                    <Button variant="link" colorScheme='blue' onClick={() => navigate('/forgot-password')}>
                        Forgot Password?
                    </Button>
                )}
                <Text className="auth-form-footer">
                    {isLogin ?
                        (<>
                            Don't have an account?
                            <Button variant="link" colorScheme='blue' as={RouterLink} to="/register">Register</Button>
                        </>)
                        :
                        (<>
                            Have an account?
                            <Button variant="link" colorScheme='blue' as={RouterLink} to="/login">Sign In</Button></>)
                    }
                </Text>
            </VStack>
        </Box>
    );
};

export default AuthForm;
