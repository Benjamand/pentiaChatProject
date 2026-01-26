import auth from '@react-native-firebase/auth';
import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
// import { FacebookButton } from '../../UI/Buttons/FacebookButton';
import { GoogleButton } from '../../UI/Buttons/GoogleButton';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signIn = async () => {
    await auth().signInWithEmailAndPassword(email, password);
  };

  return (
    <View>
      <Text>Login</Text>

      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput
        placeholder="Password"
        secureTextEntry
        onChangeText={setPassword}
      />

      <Button title="Sign In" onPress={signIn} />
      <GoogleButton />
      <Button
        title="Go to Register"
        onPress={() => navigation.navigate('Register')}
      />
    </View>
  );
}