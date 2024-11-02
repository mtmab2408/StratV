import React,{useContext, useState} from 'react';
import 'react-native-gesture-handler';
import { StyleSheet, Text, View , TextInput, ImageBackground, TouchableOpacity, Image, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import background from '../../helpers/background';
import AppContext from '../../helpers/context';
import axios from 'axios';
import siteUrl from '../../helpers/siteUrl';
import errorDetails from '../../helpers/errorDetails';

const Login = () =>{
  const navigation = useNavigation();
  const { authSuccessful, logoutSuccessful } = useContext(AppContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function storeUserSession(value) {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem('user_token', jsonValue);
    } catch (error) {
      // There was an error on the native side
    }
  }

  const login = () => {
    console.log('sent')
    axios.post(`${siteUrl}/api/login`, {
      email: email,
      password: password,
    })
      .then(async function ({ data }) {
        console.log(data);
        if (data.success && data.data.error) {
          Alert.alert('Error', 'Invalid credentials. Please try again.');
        } else {
          console.log(data);
          await storeUserSession(data.data.token);
          authSuccessful();
        }
      })
      .catch(error => {
        errorDetails(error);
      });
  }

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
                  style={styles.input}
                  placeholder="Email" 
                  placeholderTextColor="#adadad"
                  value={email}
                  onChangeText={setEmail}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#adadad"
                  value={password}
                  onChangeText={setPassword}
                />

                <View style={{flexDirection :'row' , justifyContent:'center'}} >
                  <TouchableOpacity style={styles.button} onPress={login}>
                    <Text style={styles.buttonText}>LOG IN</Text>
                  </TouchableOpacity>
                </View>

                <View style={{flexDirection :'row' , justifyContent:'center' ,marginTop:15}}>
                  <View style={{justifyContent:'center'}}><Text style={styles.text}> Don't have account? Signup </Text></View>
                  <View><TouchableOpacity onPress={()=>{navigation.navigate('Register')}}><Text style={{color:'#ff4655', fontWeight:'500'}}>here</Text></TouchableOpacity></View>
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
      paddingVertical: 8,
      color:'#000',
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

  export default Login;