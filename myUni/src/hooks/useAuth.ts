//controls all the auth functions
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [loading,setLoading]=useState<boolean>(true);
    const navigate = useNavigate();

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
    const loginWithToken = async (token:string)=>{
        try{
            const response= await axios.post('http://localhost:3000/auth/validate-token',{token});
            if(response.data.valid){
                localStorage.setItem('token',token);
                setIsAuthenticated(true);
            }
        } catch(error){
            console.log("Failed to login with token: ",error);
            setIsAuthenticated(false);
        } finally {

        }
    }

    return { isAuthenticated, login, register, logout, loginWithToken, loading };
};
