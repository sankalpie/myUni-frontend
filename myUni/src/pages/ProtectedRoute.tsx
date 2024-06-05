import { Navigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useEffect } from 'react';
import { Flex, Spinner } from '@chakra-ui/react';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    const { isAuthenticated, loginWithToken, loading } = useAuth();
    //the searchParams is for google auth
    //after google auth, the backend will redirect us to http://127.0.0.1:5173/dasboard?token=some_token
    //so we need to extract the token from the address
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');

    useEffect(() => {
        if (token && !isAuthenticated) {
            loginWithToken(token);
        }
    }, [token, isAuthenticated]);

    if (loading) {
        // console.log("In the loading condition");
        return (<>
            <Flex justify="center" align="center" height="100vh">
                <Spinner size='xl' />
            </Flex>
        </>)
    }


    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }

    // console.log("user is authenticated successfully");
    return children;
};

export default ProtectedRoute;
