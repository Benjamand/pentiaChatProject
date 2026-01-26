/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import auth from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { NavigationContainer } from '@react-navigation/native';
import { useEffect } from 'react';
import { StyleSheet, useColorScheme } from 'react-native';
import {
  SafeAreaProvider
} from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import RootNavigator from './src/navigation/RootNavigator';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '294731192906-mjmme3162meat57a85r7o135auvob7ep.apps.googleusercontent.com',
    });
  }, []);

  useEffect(() => {
    auth()
      .getRedirectResult()
      .then(result => {
        if (result?.user) {
          console.log('Facebook login success');
        }
      })
      .catch(e => console.error('Redirect error', e));
  }, []);

  if (__DEV__) {
    const originalHandler = ErrorUtils.getGlobalHandler();


    ErrorUtils.setGlobalHandler((error, isFatal) => {
      console.error('GLOBAL ERROR:', error);
      originalHandler(error, isFatal);
    });
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
