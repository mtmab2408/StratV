import React, {useEffect, useRef, useState} from 'react'
import { View,Text, StyleSheet, TouchableOpacity, ScrollView, Button, ImageBackground, Image } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import { Video, ResizeMode } from 'expo-av';
import background from '../helpers/background';
import siteUrl from '../helpers/siteUrl';
import YoutubePlayer from "react-native-youtube-iframe";

const AgentContentScreen = ({route, navigation}) => {

  const allLineups = [
    {
      id:1,
      name:'lineup 1',
      description:'dummy desc',
      video_path:`${siteUrl}/videos/1.mp4`,
      ability_id:38,
      views:3,
    },
    {
      id:2,
      name:'lineup 2',
      description:'dummy desc',
      video_path:`${siteUrl}/videos/2.mp4`,
      ability_id:39,
      views:5,
    },
    {
      id:3,
      name:'lineup 3',
      description:'dummy desc',
      video_path:`${siteUrl}/videos/1.mp4`,
      ability_id:40,
      views:6,
    },
    {
      id:4,
      name:'lineup 4',
      description:'dummy desc',
      video_path:`${siteUrl}/videos/2.mp4`,
      ability_id:41,
      views:5,
    }
  ]

  const [filteredLineups, setFilteredLineups] = useState(allLineups);
  const [activeAbility, setActiveAbility] = useState('');
  const [agentAbilities] = useState(route.params.abilities ?? []);
  const [selectedMap] = useState(route.params.map ?? '');
  const [selectedAgent] = useState(route.params.agent ?? '');
  const [agentImg] = useState(route.params.agentImg ?? '');
  const [mapImg] = useState(route.params.mapImg ?? '');

  useEffect(()=>{
    console.log(route.params);
  },[])

  const updateActiveLineups = (ability) =>{

    if(ability == activeAbility){
      setActiveAbility("")
      setFilteredLineups(allLineups)
    }else{
      setActiveAbility(ability);
      setFilteredLineups(allLineups.filter(v=>v.ability_id == ability))
    }

  }

  const AbilityFilterComponent = ({ability}) => {
    return(
      <TouchableOpacity style={[styles.singleAbility, activeAbility == ability.id ? {borderColor:'#efefefaa', elevation:3, backgroundColor:'#efefef66'}: {} ]} onPress={()=>{updateActiveLineups(ability.id)}}>
        <View style={styles.abilityIcon}>
          <Image source={{uri:`${siteUrl}${ability.img_path}`}} style={{height:30, width:30}}/>
        </View>
        <View style={styles.singleAbilityInner}>
        </View>
        <Text style={{color:'#fff', textTransform:'capitalize',fontSize:12}}>{ability.input_key}</Text>
      </TouchableOpacity>
    )
  }

  return (
    <View style={{flex:1}}>
      <ImageBackground source={background.src} style={{flex:1}}>
        <View style={{backgroundColor:'#000000cc', flex:1}}>
          <View style={styles.navbar}>
            <ImageBackground source={{uri:mapImg}} style={{flex:1, flexDirection:'row', borderBottomWidth:1, borderColor:'#fff'}}>
              <TouchableOpacity onPress={()=>navigation.navigate('SelectionScreen')} style={{flex:1, justifyContent:'center',}}>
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
          <View style={styles.abilitiesBar}>
            {
              agentAbilities.map((ab,i)=>{
                return(
                  <AbilityFilterComponent key={i} ability={ab} />
                )
              })
            }
          
          </View>
          <ScrollView style={{flex:1, paddingTop:5}}>
                {
                  filteredLineups.map((vid,id)=>{
                    return(
                      <View style={styles.videoContainer} key={id}>
                        <View style={{width:'100%', flex:1}}>
                          <YoutubePlayer       
                            height={220} 
                            viewContainerStyle={styles.video}  
                            videoId={"9Jrc3C6wj28"}    
                          />
                        </View>
                        <View style={{flex:1}}>
                          <View style={{flexDirection:'row'}}>
                            <View style={{width:'70%', justifyContent:'center'}}>
                              <Text style={styles.videoDescription}>One Way on Ascent A side</Text>
                            </View>
                            <View style={{width:'30%', flexDirection:'row', justifyContent:'flex-end', alignItems:'center'}}>
                              <TouchableOpacity style={styles.iconContainer}><Image source={require('../assets/up-arrow.png')} style={styles.icons}/><Text style={styles.iconText}>1</Text></TouchableOpacity>
                              <TouchableOpacity style={styles.iconContainer}><Image source={require('../assets/down-arrow.png')} style={styles.icons}/><Text style={styles.iconText}>1</Text></TouchableOpacity>
                            </View>
                          </View>
                            <View style={{width:'100%', alignItems:'flex-start'}}>
                              <Image source={{uri:'http://10.0.2.2:8000/imgs/abilities/Dark_Cover.webp'}} style={{width:22, height:22, marginTop:5}}/>
                            </View>
                        </View>
                      </View>
                    )
                  })
                }
          </ScrollView>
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
  singleAbility:{
    flex:1,
    paddingHorizontal:10,
    marginHorizontal:10,
    marginVertical:3,
    justifyContent:'center',
    alignItems:'center',
    paddingVertical:7,
    borderWidth:1, 
    borderRadius:5,
    borderColor:'transparent',
  },
  singleAbilityInner:{
    borderWidth:1.5,
    backgroundColor:'#fff',
    borderBottomLeftRadius:50,
    borderBottomRightRadius:50,
    borderColor:'#fff',
    height:7.5,
    width:55,
    marginBottom:5,
  },
  abilityIcon:{
    height:40, 
    width:40, 
    alignItems:'center'
  },
  video:{
    width:'100%',
    height:'100%',
    aspectRatio:16/9,
    backgroundColor:'green',
    borderRadius:8,
    borderWidth:1,
    borderColor:'#ffffff22',
    marginBottom:10
  },
  videoContainer:{
    backgroundColor:'#efefef66', 
    // backgroundColor:'#5d5e62cc', 
    flex:1, 
    marginBottom:15, 
    marginHorizontal:10, 
    padding:12, 
    borderRadius:8,
    borderWidth:1,
    borderColor:'#fff'
  },
  videoDescription:{
    color:'#fff',
    fontSize:14,
    fontFamily:'dinnextw1g',
  },
  iconContainer:{
    flexDirection:'row',
    paddingLeft:10
  },
  icons:{
    width:18, 
    height:18
  },
  iconText:{
    paddingLeft:2,
    fontSize:14,
    alignItems:'center',
    justifyContent:'center',
    color:'#fff'
  }

})

export default AgentContentScreen