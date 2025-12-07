import React, {useEffect, useRef, useState} from 'react'
import { View,Text, StyleSheet, TouchableOpacity, ScrollView, Button, ImageBackground, Image } from 'react-native'
import background from '../helpers/background';
import siteUrl from '../helpers/siteUrl';
import YoutubePlayer from "react-native-youtube-iframe";

const VideoScreen = ({route,navigation}) => {

  const [selectedMap] = useState(route.params.map ?? '');
  const [agentImg] = useState(route.params.agentImg ?? '');
  const [mapImg] = useState(route.params.mapImg ?? '');

  return (
    <View style={{flex:1}}>
      <ImageBackground source={background.src} style={{flex:1}}>
        <View style={{backgroundColor:'#000000cc', flex:1}}>
          <View style={styles.navbar}>
            <ImageBackground source={{uri:mapImg}} style={{flex:1, flexDirection:'row', borderBottomWidth:1, borderColor:'#fff'}}>
              <TouchableOpacity onPress={()=>navigation.goBack()} style={{flex:1, justifyContent:'center',}}>
                <Image source={require('../assets/back.png')} style={{width:25, height:25, marginLeft:15}} />
              </TouchableOpacity>
              <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
                <Text style={{color:'#fff', fontSize:28, fontFamily:'dinnextw1g' }}>
                  {selectedMap}
                </Text>
              </View>
              <View style={{flex:1, alignItems:'flex-end', justifyContent:'center'}}>
                <Image source={{uri:agentImg}} style={{width:60, height:60, marginRight:15, borderWidth:1, borderColor:'#fff'}}/>
              </View>
            </ImageBackground>
          </View>
        </View>
      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  navbar:{
    height:70,
    width:'100%',
    display:'flex',
    flexDirection:'row',
    justifyContent:'space-between'
  },
  abilitiesBar:{
    flexDirection:'row',
    width:'100%',
    gap:4,
    paddingTop:5,
    // paddingHorizontal,
  },
  
})

export default VideoScreen