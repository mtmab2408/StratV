import React, { useState, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import 'react-native-gesture-handler';
import { StyleSheet, Text, View , TextInput, ImageBackground, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import background from '../../helpers/background';
import siteUrl from '../../helpers/siteUrl';
import errorDetails from '../../helpers/errorDetails';
import postData from '../../helpers/axiosReq';
import AppContext from "../../helpers/context";
import { useToast } from 'react-native-toast-notifications';


const Register = () =>{
  const toast = useToast();

  const { authSuccessful, setUser } = useContext(AppContext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  async function storeUserSession(value) {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem('user_token', jsonValue);
    } catch (error) {
      console.log(error);
    }
  }

  const register = async () => {
    setIsLoading(true);
    axios.post(`${siteUrl}/api/register`, {
      name: name,
      email: email,
      password: password,
    })
      .then(async function ({ data }) {
        if (data.success && data.data.error) {
          toast.show('Error Occured, Try Again.', {
            type: 'danger',
          });
        } else {
          toast.show('Welcome! :)', {
            type: 'success',
          });
          await storeUserSession(data.data.token);
          setUser({...data.data.user, token: data.data.token});
          setTimeout(()=>{
            authSuccessful();
          },500)
        }
        setIsLoading(false);
      })
      .catch(error => {
        console.log(error);
      });

  }


  const navigation = useNavigation();

    return (
        <View style={styles.container}>
          <ImageBackground source={background.src} style={{flex:1}}>
            <View style={styles.innerContainer}>
              <View style={{backgroundColor:'#0f1923d1', padding:20}}>
                <View style={{alignItems:'center', paddingBottom:20}}>
                  <View style={{ backgroundColor:'#fff', alignItems:'center',  paddingHorizontal:10, paddingVertical:5, flexDirection:'row', borderRadius:20}}>
                    <Image source={require('../../assets/logo.png')} style={{width:45, height:45, marginRight:7.5}}/>
                    <Text style={{fontFamily:'dinnextw1g_medium', fontSize:26}}>StartV</Text>
                  </View>
                </View>
              <TextInput
                editable={!isLoading}
                style={styles.input}
                placeholder="Name" 
                placeholderTextColor="#adadad"
                onChangeText={setName}
              />
              <TextInput
                editable={!isLoading}
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#adadad"
                onChangeText={setEmail}
              />
              <TextInput
                editable={!isLoading}
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#adadad"
                onChangeText={setPassword}
              />
                <View style={{flexDirection :'row' , justifyContent:'center'}} >
                  <TouchableOpacity style={[styles.button, isLoading && { opacity:0.75 }]} disabled={isLoading} onPress={register}>
                    <View style={{flexDirection:'row',justifyContent:'center',alignContent:'center'}}>
                      <Text style={styles.buttonText}>SIGNUP</Text>
                      {isLoading && <ActivityIndicator color={'#fff'} style={{paddingLeft:3}}/>}
                    </View>
                  </TouchableOpacity>
                </View>

                <View style={{flexDirection :'row' , justifyContent:'center' ,marginTop:15}}>
                  <View style={{justifyContent:'center'}}><Text style={styles.text}> Already have an account? Login </Text></View>
                  <View><TouchableOpacity onPress={()=>{navigation.navigate('Login')}}><Text style={{color:'#ff4655', fontWeight:'500'}}>here</Text></TouchableOpacity></View>
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>    
      );
}

const styles = StyleSheet.create({
    container:{
      flex:1,
    },
    innerContainer:{
      flex:1, 
      justifyContent:'flex-end', 
    },
    input: {
      marginBottom: 20,
      paddingHorizontal: 18,
      paddingVertical: 13,
      color:'#000a',
      backgroundColor:'#f8f8f8',
      fontSize:14,
      fontFamily:'dinnextw1g_medium',
      opacity:0.95
    },
    button: {
      alignItems: 'center',
      justifyContent: 'center',
      fontSize:12,
      paddingVertical: 10,
      paddingHorizontal: 25,
      // backgroundColor: '#ee5961',
      // borderColor: '#fff',
      backgroundColor:'#ff4655'
    },
    buttonText:{
      fontSize: 19,
      fontFamily:'dinnextw1g',
      // color: '#fff',
      color:'#fff'
    },
    text: {
      fontSize: 14,
      fontFamily:'dinnextw1g_light',
      color: '#fff',
    }
});

  export default Register;