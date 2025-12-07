import React from "react";
import { Text } from "react-native";

import ProfileScreen from "../screens/Setting/ProfileScreen";
import PasswordScreen from "../screens/Setting/PasswordScreen";
import FeedbackScreen from "../screens/Setting/FeedbackScreen";
import HelpScreen from "../screens/Setting/HelpScreen";
import SettingsScreen from "../screens/SettingsScreen";

// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// const Stack = createNativeStackNavigator();

import { createStackNavigator } from '@react-navigation/stack';
const Stack = createStackNavigator();

const SettingsNavigator = () => {
    return ( 
        <Stack.Navigator initialRouteName="SettingsScreen" detachInactiveScreens={true}>
            <Stack.Screen name="SettingsScreen"  component={SettingsScreen} options={{ headerShown: false }}/>
            <Stack.Screen name="ProfileScreen" component={ProfileScreen} options={{ headerShown: false }}/>
            <Stack.Screen name="PasswordScreen" component={PasswordScreen} options={{ headerShown: false }}/>
            <Stack.Screen name="FeedbackScreen" component={FeedbackScreen} options={{ headerShown: false }}/>
            <Stack.Screen name="HelpScreen" component={HelpScreen} options={{ headerShown: false }}/>
        </Stack.Navigator>
    );
}
 
export default SettingsNavigator;

