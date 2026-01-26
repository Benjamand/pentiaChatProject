import auth from '@react-native-firebase/auth';
import { Button } from 'react-native';
import { AccessToken, LoginManager } from 'react-native-fbsdk-next';

export function FacebookButton() {
    const signIn = async () => {
        const result = await LoginManager.logInWithPermissions(['public_profile', 'email']);
        if (result.isCancelled) return;

        const data = await AccessToken.getCurrentAccessToken();
        if (!data) throw new Error('No access token');

        const credential = auth.FacebookAuthProvider.credential(data.accessToken);
        await auth().signInWithCredential(credential);
    };

    return <Button title="Continue with Facebook" onPress={signIn} />;
}