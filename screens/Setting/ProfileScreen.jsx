import React,{useState} from 'react'
import { View, Text, TextInput } from 'react-native'
import TemplateScreen from './TemplateScreen'

const ProfileScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <TemplateScreen title={"Profile"}>
        <TextInput
          // style={styles.input}
          placeholder="Email" 
          placeholderTextColor="#adadad"
          value={name}
          onChangeText={setName}
        />
    </TemplateScreen>
  )
}

export default ProfileScreen