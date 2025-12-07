import React, {useState, useEffect} from "react";
import { NavigationContainer } from '@react-navigation/native';
import axios from 'axios';
import AppContext from "../helpers/context";

import WaitingScreen from "../screens/WaitingScreen";
import AuthNavigator from "../screens/Auth/AuthNavigator";
import AsyncStorage from '@react-native-async-storage/async-storage';
import BottomTabNavigator from "./BottomTabNavigator";
import siteUrl from "../helpers/siteUrl";
import { StatusBar } from "react-native";


const AppNavigator = (props) => {
  
  const [isAuth, setIsAuth] = useState(null);
  const [user, setUser] = useState(null);

  async function retrieveUserSession() {
      try {   
        const jsonValue = await AsyncStorage.getItem('user_token');
        const token = jsonValue != null ? JSON.parse(jsonValue) : null;

        if (token) {
          console.log('request sent')
          axios.get(`${siteUrl}/api/user`, {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          })
            .then(response => {
              if (response.data.email) {
                setUser({...response.data, token:token});
                if (response.data.token) {
                  AsyncStorage.setItem('user_token', JSON.stringify(response.data.token));
                }
                setIsAuth(true);
              } else {
                setIsAuth(false);
              }
            })
            .catch(error => {
              console.log('Error verifying token:', error);
              setIsAuth(false);
            });
        } else {
          setIsAuth(false);
        }

    } catch (error) {

    }
  }

  const authSuccessful = () =>{
    setIsAuth(true);
  }

  const logoutSuccessful = async () =>{
    await AsyncStorage.removeItem('user_token')
    setIsAuth(false);
  }

  useEffect(()=>{
    setTimeout(()=>{
      // authSuccessful();
      retrieveUserSession();
    },500)
  },[])
  

  return (
    <AppContext.Provider value={{authSuccessful, logoutSuccessful, user, setUser}}>
      <NavigationContainer>
          <StatusBar 
            barStyle="light-content"  
            backgroundColor="#000" 
          />
          {isAuth == null && <WaitingScreen />}
          {isAuth && <BottomTabNavigator />}
          {!isAuth && isAuth != null && <AuthNavigator />}
          {/* <MainNavigator /> */}
      </NavigationContainer>
    </AppContext.Provider>
  );

  
};

export default AppNavigator;