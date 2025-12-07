import { useNavigation } from '@react-navigation/native';
import React from 'react'
import {View, Text, StyleSheet, ImageBackground} from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import background from '../../helpers/background';

const AuthSelectionScreen = () => {

    const navigation = useNavigation();

  return (
    <View style={{flex:1}}>
        <ImageBackground source={background.src} style={{flex:1, justifyContent:'flex-end'}}>
            <View style={{backgroundColor:'#0f1923d1', paddingHorizontal:20, paddingVertical:40}}>
                <Text style={{fontSize:28, fontFamily:'dinnextw1g_medium', color:'#fff', textAlign:'center'}}>\ MASTER YOUR AGENT \</Text>
                <View style={{flexDirection:'row', gap:20}}>
                    <View style={{flex:1, paddingTop:20}}>
                        <Text style={{fontFamily:'dinnextw1g', color:'#fff', fontSize:12, textAlign:'center', marginBottom:10}}>Dont have an Account</Text>
                        <TouchableOpacity onPress={()=>{navigation.navigate('Register')}} style={{backgroundColor:'#fff', justifyContent:'center', alignItems:'center', paddingVertical:18}}>
                            <Text style={{fontFamily:'dinnextw1g_medium', color:'#000', fontSize:14}}>
                                CREATE ONE
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{flex:1, paddingTop:20}}>
                        <Text style={{fontFamily:'dinnextw1g', color:'#fff', fontSize:12, textAlign:'center', marginBottom:10}}>Already have an Account</Text>
                        <TouchableOpacity onPress={()=>{navigation.navigate('Login')}} style={{backgroundColor:'#ff4655', justifyContent:'center', alignItems:'center', paddingVertical:18}}>
                            <Text style={{fontFamily:'dinnextw1g_medium', color:'#fff', fontSize:14}}>
                                SIGN IN
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
    
})

export default AuthSelectionScreen;
