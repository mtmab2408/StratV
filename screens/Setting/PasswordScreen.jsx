import axios from 'axios';
import React,{useEffect, useState, useContext} from 'react'
import { View, Text, TextInput, StyleSheet, TouchableOpacity,ScrollView ,KeyboardAvoidingView , Platform, Image, ActivityIndicator } from 'react-native'
import TemplateScreen from './TemplateScreen'
import siteUrl from '../../helpers/siteUrl';
import AppContext from '../../helpers/context';
import errorDetails from '../../helpers/errorDetails';
import { useToast } from 'react-native-toast-notifications';
const ProfileScreen = () => {
  const toast = useToast();
  
  const { user } = useContext(AppContext);

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [focusedInput, setFocusedInput] = useState(false);
  const [showPasswordWarning, setPasswordWarning] = useState(false)
  const [isLoading, setIsLoading] = useState(false);

  useEffect(()=>{
    if(newPassword && confirmPassword)
      setPasswordWarning(newPassword != confirmPassword)

  },[newPassword,confirmPassword])

  const updatePassword = async () => {
    const formData = new FormData();
    formData.append('token', user.token);
    formData.append('oldPassword', oldPassword);
    formData.append('newPassword', newPassword);
  
    try {
      setIsLoading(true);
      const response = await axios.post(
        `${siteUrl}/api/settings/update_password`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${user.token}`, 
          },
        }
      );
  
      console.log(response.data);

      if (response.data.success) {
        toast.show(response.data.message, {
          type: 'success',
        });
      }else if(response.data.error){
        toast.show(response.data.message, {
          type: 'danger',
        });
      } 
      setIsLoading(false);
    } catch (error) {
      errorDetails(error);
    }
  };
  
  return (
    <TemplateScreen title={"Security"}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
       <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
       <View style={[styles.container, focusedInput ? {marginBottom:100} : {marginBottom:20}]}>
          <Image source={{uri:`${siteUrl}/imgs/abilities/Lockdown.webp`}} style={{width:80, height:80, alignSelf:'center'}} />
          <Text style={{color:'#fff', textAlign:'center', marginBottom:20, fontFamily:'dinnextw1g_medium',}}>Update Your Password</Text>
          <View style={{backgroundColor:'#efefefab', borderRadius:10}}>
            <View style={styles.inputContainer}>
              <Text style={{color:'#f62e50', fontSize:10}}>
                Old Password
              </Text>
              <TextInput
                editable={!isLoading}
                placeholder=''
                placeholderTextColor={'#fff'}
                value={oldPassword}
                onChangeText={setOldPassword}
                style={styles.input}
                onFocus={() => setFocusedInput(true)}
                onBlur={() => setFocusedInput(false)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={{color:'#f62e50', fontSize:10}}>
                New Password
              </Text>
              <TextInput
                editable={!isLoading}
                placeholder=''
                placeholderTextColor={'#fff'}
                value={newPassword}
                onChangeText={setNewPassword}
                style={styles.input}
                onFocus={() => setFocusedInput(true)}
                onBlur={() => setFocusedInput(false)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={{color:'#f62e50', fontSize:10}}>
                Confirm Password
              </Text>
              <TextInput
                editable={!isLoading}
                placeholder=''
                placeholderTextColor={'#fff'}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                style={[styles.input, showPasswordWarning && {borderColor:'#ff4655'}]}
                onFocus={() => setFocusedInput(true)}
                onBlur={() => setFocusedInput(false)}
              />
              {showPasswordWarning && <Text style={{fontSize:9, fontFamily:'dinnextw1g_light', fontWeight:'bold', marginTop:8, color:'#ff4655'}}>Password doesn't match.</Text>}
            </View>
          </View>
          <View style={{ height: 100, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <TouchableOpacity onPress={updatePassword} style={[{ padding: 3, borderColor: '#fff', borderWidth: 0.3 }, isLoading && { opacity:0.75 }]} disabled={isLoading}>
              <View style={styles.submitBtn}>
                <Text style={styles.submitBtnText}>Update</Text>
                {isLoading && <ActivityIndicator color={'#fff'} style={{paddingLeft:3}}/>}
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
       </KeyboardAvoidingView>
    </TemplateScreen>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical:25,
    paddingHorizontal:15,
    justifyContent:'flex-end',
    marginBottom:60
  },
  inputContainer:{
    marginVertical: 10,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  input: {
    color:'#fff',
    fontSize:14,
    fontFamily:'dinnextw1g_medium',
    borderBottomWidth:1,
    borderColor:'#f8f8f8'
  },
  submitBtn: {
    backgroundColor: '#ff4655',
    width: 100,
    height: 40,
    display: 'flex',
    justifyContent: 'center',
    flexDirection:'row',
    alignItems: 'center'
  },
  submitBtnText: {
    fontSize: 18,
    fontFamily: 'dinnextw1g_medium',
    color: '#fff'
  }
});

export default ProfileScreen