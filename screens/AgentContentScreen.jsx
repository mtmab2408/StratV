import React, {useEffect, useRef, useState, useContext} from 'react'
import { View,Text, StyleSheet, TouchableOpacity, ScrollView, Button, ImageBackground, Image } from 'react-native'
import { useNavigation } from '@react-navigation/native';
import background from '../helpers/background';
import siteUrl from '../helpers/siteUrl';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import postData from '../helpers/axiosReq';
import AppContext from '../helpers/context';

const AgentContentScreen = ({route}) => {

  const { user } = useContext(AppContext);
  const navigation = useNavigation();
  const tabBarHeight = useBottomTabBarHeight();

  const [allLineups] = useState(route.params.lineups ?? []);
  const [filteredLineups, setFilteredLineups] = useState(allLineups);
  const [activeAbility, setActiveAbility] = useState('');
  const [agentAbilities] = useState(route.params.abilities ?? []);
  const [selectedMap] = useState(route.params.map ?? '');
  const [selectedAgent] = useState(route.params.agent ?? '');
  const [agentImg] = useState(route.params.agentImg ?? '');
  const [mapImg] = useState(route.params.mapImg ?? '');

  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const onLayout = (event) => {
    const { width, height } = event.nativeEvent.layout;
    setDimensions({ width, height });
  };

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

  const vote = async (lineupId, upVote) => {
    console.log('here');
    const data = await postData(`${siteUrl}/api/vote`, { lineupId: lineupId, upVote:upVote, userId:user.id });
    console.log('vote response')
    console.log(data);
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
        <View style={{backgroundColor:'#000000cc', flex:1, paddingBottom: tabBarHeight}}>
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
                  filteredLineups.map((lineup,id)=>{
                    return(
                      <View style={styles.videoContainer} key={lineup.id+"_"+id}>
                        <View style={{width:'100%', flex:1}}>
                          <TouchableOpacity style={styles.video}  onLayout={onLayout} onPress={()=>navigation.navigate('VideoScreen',{selectedMap,mapImg,agentImg})}>
                            <Image
                              source={{uri:`${siteUrl}/thumbnails/1.png`}}
                              style={{borderRadius:8, width:dimensions.width, height: dimensions.height, borderWidth:1, borderColor:'#fff'}}
                            />
                            {/* <Image
                              source={{uri:`${siteUrl}/imgs/maps/Ascent.png`}}
                              style={{borderRadius:8, width:dimensions.width, height: dimensions.height, borderWidth:1, borderColor:'#fff'}}
                            /> */}
                            <View style={{position:'absolute', width:'100%', height:'100%', alignItems:'center', justifyContent:'center'}}>
                              <View style={{backgroundColor:'#fff',height:50, width:50, alignItems:'center', justifyContent:'center', borderRadius:100}}>
                                <Image source={require('../assets/play-button.png')} style={{width:50, height:50}}/>
                              </View>
                            </View>
                          </TouchableOpacity>
                          {/* <YoutubePlayer       
                            height={220} 
                            viewContainerStyle={styles.video}  
                            videoId={"9Jrc3C6wj28"}
                            resumePlayAndroid={false}    
                          /> */}
                        </View>
                        <View style={{flex:1}}>
                          <View style={{flexDirection:'row'}}>
                            <View style={{width:'70%', justifyContent:'center'}}>
                              <Text style={styles.videoDescription}>One Way on Ascent A side</Text>
                            </View>
                            <View style={{width:'30%', flexDirection:'row', justifyContent:'flex-end', alignItems:'center'}}>
                              <TouchableOpacity style={styles.iconContainer} onPress={()=>vote(lineup.id, true)}><Image source={require('../assets/up-arrow.png')} style={styles.icons}/><Text style={styles.iconText}>1</Text></TouchableOpacity>
                              <TouchableOpacity style={styles.iconContainer} onPress={()=>vote(lineup.id, false)}><Image source={require('../assets/down-arrow.png')} style={styles.icons}/><Text style={styles.iconText}>1</Text></TouchableOpacity>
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
    flex:1,
    // maxWidth:600,
    width:'100%',
    borderRadius:8,
    marginBottom:10,
    aspectRatio:16/9
  },
  videoContainer:{
    backgroundColor:'#efefefab', 
    // backgroundColor:'#5d5e62cc', 
    flex:1, 
    marginBottom:15, 
    // marginHorizontal:10, 
    padding:12, 
    // borderRadius:8,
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