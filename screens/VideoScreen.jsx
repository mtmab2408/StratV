import React, {useEffect, useRef, useState,useCallback} from 'react'
import { View,Text, StyleSheet, TouchableOpacity, BackHandler, ImageBackground, Image } from 'react-native'
import background from '../helpers/background';
import siteUrl from '../helpers/siteUrl';
import YoutubePlayer from "react-native-youtube-iframe";
import * as ScreenOrientation from 'expo-screen-orientation';
import { BlurView } from 'expo-blur';

const VideoScreen = ({route,navigation}) => {

  const [selectedMap] = useState(route.params.map ?? '');
  const [agentImg] = useState(route.params.agentImg ?? '');
  const [mapImg] = useState(route.params.mapImg ?? '');

  const [isFullScreen, setIsFullScreen] = useState(false);

  const onFullScreenChange = useCallback(async (fullScreen) => {
    setIsFullScreen(fullScreen);
    if (fullScreen) {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    } else {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    }
  }, []);

  useEffect(()=>{

    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    navigation.getParent().setOptions({ tabBarStyle: { display: 'none',  } });
    BackHandler.addEventListener('hardwareBackPress', navigateBack);

    return () => {
      navigation.getParent().setOptions({ 
        tabBarStyle: { display: 'flex',position: 'absolute', backgroundColor:'#000000' },
        tabBarBackground: () => (
          <BlurView tint="light" intensity={20} style={{flex:1}} />
      ),
      })
      BackHandler.removeEventListener('hardwareBackPress', navigateBack);
    };
  },[])

  const navigateBack = async () =>{
    await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP)
    navigation.goBack()
  }

  return (
    <View style={{flex:1}}>
      <ImageBackground source={background.src} style={{flex:1}}>
        <View style={{backgroundColor:'#000000cc', flex:1}}>
          <View style={styles.navbar}>
              <TouchableOpacity onPress={navigateBack} style={{flex:1, justifyContent:'center',}}>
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
          </View>
          <View style={{flex:1, flexDirection:'row', justifyContent:'center'}}>
            <View style={{aspectRatio:16/9, justifyContent:'center', backgroundColor:'transparent'}}>
              <YoutubePlayer
                height={'100%'}
                play={true}
                viewContainerStyle={styles.videoContainer}
                videoId={"9Jrc3C6wj28"}
                forceAndroidAutoplay 
                onFullScreenChange={onFullScreenChange}
              />
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  navbar:{
    position:'absolute',
    top:0,
    zIndex:1,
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
  videoContainer:{
    // transform:[{rotate:'90deg'}], 

    backgroundColor:'transparent',
    padding:10,
    aspectRatio:16/9,
    width:'100%',
    height:'100%'
  }
})

export default VideoScreen