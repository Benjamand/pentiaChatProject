/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import auth from '@react-native-firebase/auth';
import { NewAppScreen } from '@react-native/new-app-screen';
import { useEffect, useState } from 'react';
import { Button, StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';



function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(setUser);
    return unsubscribe;
  }, []);

  const signIn = async () => {
    try {
      await auth().signInWithEmailAndPassword(
        'test@example.com',
        'password123'
      );
    } catch (e: any) {
      console.error(e.message);
    }
  };

  const signUp = async () => {
    try {
      await auth().createUserWithEmailAndPassword(
        'test@example.com',
        'password123'
      );
    } catch (e: any) {
      console.error(e.message);
    }
  };

  const signOut = async () => {
    await auth().signOut();
  };

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 18, marginBottom: 16 }}>
        {user ? `Logged in as ${user.email}` : 'Not logged in'}
      </Text>

      {!user ? (
        <>
          <Button title="Sign In" onPress={signIn} />
          <Button title="Sign Up" onPress={signUp} />
        </>
      ) : (
        <Button title="Sign Out" onPress={signOut} />
      )}

      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
