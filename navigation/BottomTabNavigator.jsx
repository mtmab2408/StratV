import React from "react";
import { View, Text, Image } from "react-native";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

import MainNavigator from "./MainNavigator";
import SettingsNavigator from "./SettingsNavigator";

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
    return ( 
        <Tab.Navigator detachInactiveScreens={false}  screenOptions={{
            tabBarShowLabel:false,
            tabBarStyle: { position: 'absolute', backgroundColor:'#000000' },
            tabBarBackground: () => (
                <BlurView tint="light" intensity={20} style={{flex:1}} />
            ),
        }}>
            <Tab.Screen name="StratV" component={MainNavigator} options={{
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <Image
                        source={
                            focused
                                ? require('../assets/logo.png') // active state image
                                : require('../assets/inactive-logo.png') // inactive state image
                        }
                        style={{ width: 30, height: 30 }}
                        resizeMode="contain"
                    />
                ),
            }} />
            <Tab.Screen name="SettingsNavigator" component={SettingsNavigator} options={{ 
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <Ionicons
                        name={'settings-outline'}
                        size={30}
                        color={focused ? '#ff4655' : '#fff'}
                    />
                ), 
            }} />
        </Tab.Navigator>
    );
}
 
export default BottomTabNavigator;