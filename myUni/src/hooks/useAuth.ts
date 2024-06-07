//controls all the auth functions
//all the requests related to auth are here, so that we do not make any request directly from any component
import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
//using tanstack/react-query
import { useMutation, useQueryClient } from '@tanstack/react-query';

interface LoginCredentials {
    email: string;
    password: string;
}

interface RegisterCredentials {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

interface ResetPasswordCredentials {
    email: string;
    otp: string;
    newPassword: string;
}

export const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    const navigate = useNavigate();

    const queryClient = useQueryClient();

    const validateToken = useCallback(async (token: string) => {
        const response = await axios.post('http://localhost:3000/auth/validate-token', { token });
        return response.data;
    }, []);
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            validateToken(token)
                .then(data => {
                    setIsAuthenticated(data.valid);
                    setLoading(false);
                })
                .catch(error => {
                    console.error('Token validation failed:', error);
                    setIsAuthenticated(false);
                    localStorage.removeItem('token');
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, [validateToken]);

    const loginMutation = useMutation({
        mutationFn: async ({ email, password }: LoginCredentials) => {
            const response = await axios.post('http://localhost:3000/auth/login', { email, password });
            return response.data;
        },
        onSuccess: (data: any) => {
            localStorage.setItem('token', data.token);
            setIsAuthenticated(true);
            navigate('/dashboard');
        },
        onError: (error: any) => {
            console.error('Login failed:', error);
        }
    });

    const registerMutation = useMutation({
        mutationFn: async ({ firstName, lastName, email, password }: RegisterCredentials) => {
            const response = await axios.post('http://localhost:3000/auth/register', { firstName, lastName, email, password });
            return response.data;
        },
        onSuccess: (_, variables: RegisterCredentials) => {
            navigate('/otp-verification', { state: { email: variables.email } });
        },
        onError: (error: any) => {
            console.error('Registration failed:', error);
        }
    });

    const otpVerifyMutation = useMutation({
        mutationFn: async ({ email, otp }: { email: string, otp: string }) => {
            const response = await axios.post('http://localhost:3000/auth/verify-otp', { email, otp });
            return response.data;
        },
        onSuccess: (data: any) => {
            localStorage.setItem('token', data.token);
            setIsAuthenticated(true);
            navigate('/dashboard');
        },
        onError: (error: any) => {
            console.error('OTP verification failed:', error);
        }
    });

    const forgotPasswordMutation = useMutation({
        mutationFn: async (email: string) => {
            const response = await axios.post('http://localhost:3000/auth/forgot-password', { email });
            return response.data;
        },
        onSuccess: (data: any) => {
            console.log('OTP sent:', data.message);
        },
        onError: (error: any) => {
            console.error('Forgot password failed:', error);
        }
    });

    const resetPasswordMutation = useMutation({
        mutationFn: async ({ email, otp, newPassword }: ResetPasswordCredentials) => {
            const response = await axios.post('http://localhost:3000/auth/reset-password', { email, otp, newPassword });
            return response.data;
        },
        onSuccess: (data: any) => {
            console.log('Password reset:', data.message);
        },
        onError: (error: any) => {
            console.error('Reset password failed:', error);
        }
    });

    const loginWithTokenMutation = useMutation({
        mutationFn: async (token: string) => {
            const response = await axios.post('http://localhost:3000/auth/validate-token', { token });
            return response.data;
        },
        onSuccess: (data: any, variables: string) => {
            if (data.valid) {
                localStorage.setItem('token', variables);
                setIsAuthenticated(true);
                navigate('/dashboard');
            } else {
                setIsAuthenticated(false);
                navigate('/login');
            }
        },
        onError: (error: any) => {
            console.error('Token login failed:', error);
            setIsAuthenticated(false);
            navigate('/login');
        }
    });

    const logout = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
        navigate('/login');
        queryClient.clear();
    };

    return {
        isAuthenticated,
        loading,
        login: loginMutation.mutate,
        register: registerMutation.mutate,
        //OTP verification 
        verifyOtp: otpVerifyMutation.mutate,
        //forgot and reset password
        forgotPassword: forgotPasswordMutation.mutate,
        resetPassword: resetPasswordMutation.mutate,
        //logging with token
        loginWithToken: loginWithTokenMutation.mutate,
        logout
    };

};
