import React from "react";
import { Text } from "react-native";

import SelectionScreen from "../screens/SelectionScreen";
import AgentContentScreen from "../screens/AgentContentScreen";
import VideoScreen from "../screens/VideoScreen";

import { createStackNavigator } from '@react-navigation/stack';
const Stack = createStackNavigator();

// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// const Stack = createNativeStackNavigator();

const MainNavigator = () => {
    return ( 
        // <Text>Here</Text>
        <Stack.Navigator initialRouteName="SelectionScreen" detachInactiveScreens={true}>
            <Stack.Screen name="SelectionScreen" component={SelectionScreen} options={{ headerShown: false }}/>
            <Stack.Screen name="AgentContentScreen" component={AgentContentScreen} options={{ headerShown: false }}/>
            <Stack.Screen name="VideoScreen" component={VideoScreen} options={{ headerShown: false }}/>
        </Stack.Navigator>
    );
}
 
export default MainNavigator;