import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Button } from 'react-native';

export function GoogleButton() {
    const signIn = async () => {
        await GoogleSignin.hasPlayServices();

        const userInfo = await GoogleSignin.signIn();
        const { idToken } = await GoogleSignin.getTokens();

        if (!idToken) {
            throw new Error('No idToken returned from Google');
        }

        const credential = auth.GoogleAuthProvider.credential(idToken);
        await auth().signInWithCredential(credential);
    };

    return <Button title="Continue with Google" onPress={signIn} />;
}