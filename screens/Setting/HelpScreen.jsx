import axios from 'axios'
import React,{useState, useContext} from 'react'
import errorDetails from '../../helpers/errorDetails'
import { View, Text, TextInput, StyleSheet, TouchableOpacity,ScrollView ,KeyboardAvoidingView , Platform, Image, ActivityIndicator } from 'react-native'
import TemplateScreen from './TemplateScreen'
import siteUrl from '../../helpers/siteUrl'
import AppContext from '../../helpers/context'
import { useToast } from 'react-native-toast-notifications'

const ProfileScreen = () => {

  const { user } = useContext(AppContext);

  const [emailToContact, setEmailToContact] = useState('');
  const [message, setMessage] = useState('');
  const [focusedInput, setFocusedInput] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const getHelp = async () => {
    const formData = new FormData();
    formData.append('token', user.token);
    formData.append('emailToContact', emailToContact);
    formData.append('message', message);
  
    try {
      setIsLoading(true);

      const response = await axios.post(
        `${siteUrl}/api/settings/get_help`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${user.token}`, 
          },
        }
      );
  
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
  }
  
  return (
    <TemplateScreen title={"Get Help"}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
       <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
       <View style={[styles.container, focusedInput ? {marginBottom:100} : {marginBottom:20}]}>
          <Image source={{uri:`${siteUrl}/imgs/abilities/Resurrection.webp`}} style={{width:80, height:80, alignSelf:'center'}} />
          <Text style={{color:'#fff', textAlign:'center', marginBottom:20, marginTop:4, fontFamily:'dinnextw1g_medium',}}>Contact us</Text>
          <View style={{backgroundColor:'#efefefab', borderRadius:10}}>
            <View style={styles.inputContainer}>
              <Text style={{color:'#f62e50', fontSize:10}}>
                Email to Contact
              </Text>
              <TextInput
                editable={!isLoading}
                placeholder=''
                placeholderTextColor={'#fff'}
                value={emailToContact}
                onChangeText={setEmailToContact}
                style={styles.input}
                onFocus={() => setFocusedInput(true)}
                onBlur={() => setFocusedInput(false)}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={{color:'#f62e50', fontSize:10}}>
                Message
              </Text>
              <TextInput
                editable={!isLoading}
                multiline={true}
                numberOfLines={5}
                placeholder=''
                placeholderTextColor={'#fff'}
                value={message}
                onChangeText={setMessage}
                style={styles.feedbackInput}
                onFocus={() => setFocusedInput(true)}
                onBlur={() => setFocusedInput(false)}
              />
            </View>

          </View>
          <View style={{ height: 100, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <TouchableOpacity onPress={getHelp} style={[{ padding: 3, borderColor: '#fff', borderWidth: 0.3 }, isLoading && { opacity:0.75 }]} disabled={isLoading}>
              <View style={styles.submitBtn}>
                <Text style={styles.submitBtnText}>Submit</Text>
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
  feedbackInput: {
    color:'#fff',
    fontSize:14,
    fontFamily:'dinnextw1g_medium',
    borderWidth:1,
    marginTop:7.5,
    borderColor:'#f8f8f8',
    borderRadius:10,
    padding:7,
    textAlignVertical:'top'
  },
  submitBtn: {
    backgroundColor: '#ff4655',
    width: 100,
    height: 40,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection:'row'
  },
  submitBtnText: {
    fontSize: 18,
    fontFamily: 'dinnextw1g_medium',
    color: '#fff'
  }
});

export default ProfileScreen