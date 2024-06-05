import { Button, VStack } from '@chakra-ui/react';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
    const { logout } = useAuth();

    return (
        <VStack spacing={4}>
            <h1>Hello and welcome, this is the dashboard</h1>
            <Button onClick={logout}>Logout</Button>
        </VStack>
    );
};

export default Dashboard;
