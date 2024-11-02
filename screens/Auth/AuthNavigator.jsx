import React from 'react';
import {ImageBackground} from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import RegisterScreen from './RegisterScreen';
import LoginScreen from './LoginScreen';
import AuthSelectionScreen from './AuthSelectionScreen';
const Stack = createStackNavigator();
const AuthNavigator = () => {
  return (
      <Stack.Navigator screenOptions={{ headerShown: false}}>
        <Stack.Screen
            name="AuthSelectionScreen"
            component={AuthSelectionScreen}
        />
        <Stack.Screen
            name="Login"
            component={LoginScreen}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
        />
      </Stack.Navigator>
  );
};
 
export default AuthNavigator;