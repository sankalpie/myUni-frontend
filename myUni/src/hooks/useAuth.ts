//controls all the auth functions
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
        onSuccess: (data: any) => {
            localStorage.setItem('token', data.token);
            setIsAuthenticated(true);
            navigate('/dashboard');
        },
        onError: (error: any) => {
            console.error('Registration failed:', error);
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
        loginWithToken: loginWithTokenMutation.mutate,
        logout
    };
    // the login and register functions will now accept object instead of simple parameters in AuthForm.tsx
    //////////////////////////////////////////////////////////////////////////////
    //older code, no tanstack react query 
    /*
        useEffect(() => {
            const validateToken = async () => {
                const token = localStorage.getItem('token');
                if (token) {
                    try {
                        const response = await axios.post('http://localhost:3000/auth/validate-token', { token });
                        setIsAuthenticated(response.data.valid);
                        if (response.data.valid) {
                            navigate('/dashboard');
                        }
                    } catch (error) {
                        //if the token is invalid, we will set authentication status to false and then delete the invalid token
                        //this means that the user is brought back to login
                        console.error('Token validation failed:', error);
                        setIsAuthenticated(false);
                        localStorage.removeItem('token');
                    }
                }
                setLoading(false);
            };
            validateToken();
        }, [localStorage.getItem('token')]);
    
        const login = async (email: string, password: string) => {
            try {
                const response = await axios.post('http://localhost:3000/auth/login', { email, password });
                localStorage.setItem('token', response.data.token);
                setIsAuthenticated(true);
                navigate('/dashboard');
            } catch (error) {
                console.error('Login failed:', error);
            }
        };
    
        const register = async (firstName: string, lastName: string, email: string, password: string) => {
            try {
                const response = await axios.post('http://localhost:3000/auth/register', { firstName, lastName, email, password });
                localStorage.setItem('token', response.data.token);
                setIsAuthenticated(true);
                navigate('/dashboard');
            } catch (error) {
                console.error('Registration failed:', error);
            }
        };
    
        const logout = () => {
            localStorage.removeItem('token');
            setIsAuthenticated(false);
            navigate('/login');
        };
    
        //login with token
        //for google auth 
        //after google auth, the backend will redirect us to /dasboard?token=some_token
        const loginWithToken = async (token: string) => {
            try {
                const response = await axios.post('http://localhost:3000/auth/validate-token', { token });
                if (response.data.valid) {
                    localStorage.setItem('token', token);
                    setIsAuthenticated(true);
                }
            } catch (error) {
                console.log("Failed to login with token: ", error);
                setIsAuthenticated(false);
            } finally {
    
            }
        }
    
        return { isAuthenticated, login, register, logout, loginWithToken, loading };
        */
};
