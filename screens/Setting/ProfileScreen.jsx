import React,{useState, useContext} from 'react'
import axios from 'axios';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, Platform, StyleSheet, Button, ActivityIndicator } from 'react-native';
import TemplateScreen from './TemplateScreen'
import * as ImagePicker from 'expo-image-picker';
import AntDesign from '@expo/vector-icons/AntDesign';
import { Menu, MenuOptions, MenuOption, MenuTrigger } from 'react-native-popup-menu';
import siteUrl from '../../helpers/siteUrl';
import errorDetails from '../../helpers/errorDetails';
import AppContext from '../../helpers/context';
import { useToast } from 'react-native-toast-notifications';

const ProfileScreen = () => {

  const { user, setUser } = useContext(AppContext);
  const [imageUri, setImageUri] = useState(`${siteUrl}/storage/profile_images/${user.profilePicture}`);

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber);
  const [focusedInput, setFocusedInput] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const requestPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
    }
  };

  const selectImage = async () => {

    await requestPermission();
    
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [3, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const openCamera = async () => {
    await requestPermission();
    
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [3, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const updateProfile = async () => {
    const formData = new FormData();
    formData.append('token', user.token);
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phoneNumber', phoneNumber);
  
    if (imageUri) {
      const fileType = imageUri.split('.').pop();
      const uniqueFilename = `profile_${Date.now()}.${fileType}`;
  
      formData.append('profileImage', {
        uri: imageUri,
        name: uniqueFilename,
        type: `image/${fileType}`,
      });
    }

    try {

      setIsLoading(true);

      const response = await axios.post(
        `${siteUrl}/api/settings/update_profile`,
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
        setUser({...user ,...response.data.user});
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

  const toast = useToast();

  return (
    <TemplateScreen title="Profile">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={[styles.container, focusedInput ? {marginBottom:100} : {marginBottom:20}]}>
            <Image source={{uri:`${siteUrl}/imgs/abilities/From_the_Shadows.webp`}} style={{width:80, height:80, alignSelf:'center'}} />
            <Text style={{color:'#fff', textAlign:'center', marginBottom:20, fontFamily:'dinnextw1g_medium',}}>Update Your Profile</Text>
            <View style={{ backgroundColor: '#efefefab', borderRadius: 10 }}>
              <View style={[styles.inputContainer, {marginBottom:0}]}>
                <Text style={{ color: '#f62e50', fontSize: 10 }}>Profile Picture</Text>
                <View style={{ justifyContent: 'center', alignItems: 'flex-start'}}>
                  <View style={styles.imageContainer}>
                    {imageUri ? (
                      <Image source={{ uri: imageUri }} style={styles.image} />
                    ) : (
                      <Image source={require('../../assets/user.png')} style={styles.image} />
                    )}
                    <Menu>
                      <MenuTrigger style={{ position: 'absolute', backgroundColor: '#fff', borderRadius: 100, left: 15, top: -15 }}>
                        <AntDesign name="pluscircle" size={24} color="black" />
                      </MenuTrigger>
                      <MenuOptions>
                        <MenuOption onSelect={openCamera}>
                          <Text style={{ color: '#000' }}>Take Picture</Text>
                        </MenuOption>
                        <MenuOption onSelect={selectImage}>
                          <Text style={{ color: '#000' }}>Upload from Gallery</Text>
                        </MenuOption>
                        <MenuOption onSelect={() => console.log('Option 2 selected')}>
                          <Text style={{ color: 'red' }}>Remove current</Text>
                        </MenuOption>
                      </MenuOptions>
                    </Menu>
                  </View>
                </View>
              </View>

              <View style={styles.inputContainer}>
                <Text style={{ color: '#f62e50', fontSize: 10 }}>Name</Text>
                <TextInput
                  editable={!isLoading}
                  placeholder="Name"
                  placeholderTextColor="#fff"
                  value={name}
                  onChangeText={setName}
                  style={styles.input}
                  onFocus={() => setFocusedInput(true)}
                  onBlur={() => setFocusedInput(false)}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={{ color: '#f62e50', fontSize: 10 }}>Email *</Text>
                <TextInput
                  editable={!isLoading}
                  placeholder="Email"
                  placeholderTextColor="#fff"
                  value={email}
                  onChangeText={setEmail}
                  style={styles.input}
                  onFocus={() => setFocusedInput(true)}
                  onBlur={() => setFocusedInput(false)}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={{ color: '#f62e50', fontSize: 10 }}>Phone Number</Text>
                <TextInput
                  editable={!isLoading}
                  placeholder="XXXXXXX"
                  placeholderTextColor="#bfbfbf"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  style={styles.input}
                  onFocus={() => setFocusedInput(true)}
                  onBlur={() => setFocusedInput(false)}
                />
              </View>
            </View>

            <View style={{ height: 100, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <TouchableOpacity onPress={updateProfile} style={[{ padding: 3, borderColor: '#fff', borderWidth: 0.3 }, isLoading && { opacity:0.75 }]} disabled={isLoading}>
                <View style={styles.submitBtn}>
                  <Text style={styles.submitBtnText}>Update </Text>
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
  },
  image:{
    width:'100%',
    aspectRatio:1/1,
    borderRadius:100,
  },
  imageContainer: {
    width: 75,
    height: 75,
    marginTop: 10,
    borderRadius:1000,
    borderWidth:2,
    borderColor:'lightgrey',
    backgroundColor:'#fff', 
    position:'relative',
    alignItems:'center',
    justifyContent:'center'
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
    alignItems: 'center',
    flexDirection:'row'
  },
  submitBtnText: {
    fontSize: 18,
    fontFamily: 'dinnextw1g_medium',
    color: '#fff',
    textAlignVertical:'center'
  }
});

export default ProfileScreen