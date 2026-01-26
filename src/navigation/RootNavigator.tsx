import { useAuth } from '../context/AuthContext';
import { AppStack } from './AppStack';
import { AuthStack } from './AuthStack';


export default function RootNavigator() {
    const { user, loading } = useAuth();


    if (loading) return null;


    return user ? <AppStack /> : <AuthStack />;
}