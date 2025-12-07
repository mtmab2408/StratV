import React from 'react';
import {ImageBackground} from 'react-native';
import RegisterScreen from './RegisterScreen';
import LoginScreen from './LoginScreen';
import AuthSelectionScreen from './AuthSelectionScreen';

// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// const Stack = createNativeStackNavigator();

import { createStackNavigator } from '@react-navigation/stack';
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