import axios from 'axios';
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView,  ImageBackground, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Image } from 'expo-image';
import { useDispatch, useSelector } from 'react-redux';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';

import { fetchMaps, fetchAgentTypes, fetchAgents } from '../redux/slices/dataSlice';
import background from '../helpers/background';
import postData from '../helpers/axiosReq';
import siteUrl from '../helpers/siteUrl';
import errorDetails from '../helpers/errorDetails';
import WaitingScreen from './WaitingScreen';

const SelectionScreen = ({ navigation }) => {

  const dispatch = useDispatch();

  const allMaps = useSelector((state) => state.data.allMaps);
  const agentTypes = useSelector((state) => state.data.agentTypes);
  const allAgents = useSelector((state) => state.data.allAgents);

  const [selectedMap, setSelectedMap] = useState('Select Map');
  const [selectedMapImg, setSelectedMapImg] = useState(null);
  const [selectedAgent, setSelectedAgent] = useState('Select Your Agent');
  const tabBarHeight = useBottomTabBarHeight();

  const [isLoading, setIsLoading] = useState(false);

  // State to keep track of the selected agent category
  const [selectedAgentCategory, setSelectedAgentCategory] = useState('all');

  useEffect(() => {
    dispatch(fetchMaps());
    dispatch(fetchAgentTypes());
    dispatch(fetchAgents());
  }, [dispatch]);

  // Use useMemo to filter agents based on selected category
  const filteredAgents = useMemo(() => {
    return selectedAgentCategory === 'all'
      ? allAgents
      : allAgents.filter(agent => agent.agenttype_id === selectedAgentCategory);
  }, [allAgents, selectedAgentCategory]);

  const MapSelectorComponent = () => {
    const [dropdownVisible, setDropdownVisible] = useState(false);

    return (
      <View style={{ position: 'relative' }}>
        <TouchableOpacity onPress={() => setDropdownVisible(!dropdownVisible)} style={styles.mapTitle}>
          <ImageBackground source={{ uri: selectedMapImg }} style={{ width: '100%', flexDirection: 'row' }}>
            <View style={{ width: 100, height: 100, alignItems: 'center', justifyContent: 'center' }}>
              <Image source={{ uri: `${siteUrl}/imgs/spike.png` }} style={{ width: 80, height: 80 }} cachePolicy="memory-disk" />
            </View>
            <View style={{ flex: 1, display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={{ justifyContent: 'center' }}>
                <Text style={styles.mapTitleName}>
                  {selectedMap.name ?? selectedMap}
                </Text>
                <Text style={styles.agentTitleName}>
                  {selectedAgent.name ?? selectedAgent}
                </Text>
              </View>
              <View style={{ justifyContent: 'center', paddingRight: 10 }}>
                <Image source={require('../assets/down.png')} style={{ width: 25, height: 25 }} cachePolicy="memory-disk" />
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>
        {dropdownVisible &&
          <ScrollView style={{ position: 'absolute', bottom: -505, backgroundColor: '#ddd', height: 500, width: '100%', zIndex: 1 }}>
            {allMaps.map((m, id) => {
              return (
                <TouchableOpacity key={id} onPress={() => { setSelectedMap(m); setSelectedMapImg(`${siteUrl}${m.img_path}`); }} style={styles.mapTitle}>
                  <ImageBackground style={{ flex: 1, padding: 10 }} source={{ uri: `${siteUrl}${m.img_path}` }}>
                    <View style={{ flex: 1, paddingLeft: 10, display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                      <Text style={styles.mapTitleNameList}>{m.name}</Text>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        }
      </View>
    );
  };

  const AgentSelectorComponent = ({ agent }) => {
    return (
      <View style={{ width: '25%', padding: 5 }}>
        <TouchableOpacity style={[styles.singleAgentBtn, selectedAgent.id == agent.id && {borderColor:'#eecb71'}]} onPress={() => setSelectedAgent(agent)} disabled={isLoading}>
          <Image source={{ uri: `${siteUrl}${agent.img_path}` }} style={{ width: '100%', aspectRatio: 1 / 1 }} cachePolicy="memory-disk" />
        </TouchableOpacity>
      </View>
    );
  };

  const lockIn = async () => {
    setIsLoading(true);
    const data = await postData(`${siteUrl}/api/lineup`, { id: selectedAgent.id, map_id:selectedMap.id });
    setIsLoading(false);

    console.log('data sent')
    console.log(
      {
        agent: selectedAgent.name,
        agentImg: siteUrl + selectedAgent.img_path,
        map: selectedMap.name,
        mapImg: selectedMapImg,
        abilities: data.abilities,
        lineups:data.lineups,
      }
    )
    // return;

    navigation.navigate('AgentContentScreen', {
      agent: selectedAgent.name,
      agentImg: siteUrl + selectedAgent.img_path,
      map: selectedMap.name,
      mapImg: selectedMapImg,
      abilities: data.abilities,
      lineups:data.lineups,
    });
  };

  return (
    <View style={{ flex: 1 }}>
    {
      filteredAgents.length > 0 ?
        <ImageBackground source={background.src} style={{ flex: 1 }}>
          <View style={{ backgroundColor: '#000000cc', flex: 1, padding: 15, paddingBottom: tabBarHeight }}>
            <MapSelectorComponent />
            <View style={{ height: 100, flexDirection: 'row', alignItems: 'center', gap:7.5 }}>
              <TouchableOpacity style={styles.agentTypeBtn} onPress={() => setSelectedAgentCategory('all')}>
                <Image source={{ uri: `${siteUrl}/imgs/agent_type/AllClassSymbol.png` }} style={{ width: 38, height: 38 }} cachePolicy="memory-disk" />
              </TouchableOpacity>
              {agentTypes.map((at, i) => {
                return (
                  <TouchableOpacity key={i} style={[styles.agentTypeBtn, at.id == selectedAgentCategory && {borderColor:'#eecb71'}]} onPress={() => setSelectedAgentCategory(at.id)}>
                    <Image source={{ uri: `${siteUrl}${at.icon_path}` }} style={{ width: 40, height: 40 }} cachePolicy="memory-disk" />
                  </TouchableOpacity>
                );
              })}
            </View>
            <ScrollView style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5 }}>
                {filteredAgents.map((item, id) => {
                  return (
                    <AgentSelectorComponent key={id} agent={item} />
                  );
                })}
              </View>
            </ScrollView>
            <View style={{ height: 100, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <TouchableOpacity onPress={lockIn} style={{ padding: 3, borderColor: '#fff', borderWidth: 0.3 }}>
                <View style={styles.lockInBtn}>
                  <Text style={styles.lockInBtnText}>LOCK IN</Text>
                  {isLoading && <ActivityIndicator color={'#fff'} style={{paddingLeft:3}}/>}
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      : 
        <WaitingScreen />
    }
    </View>
  );
};

const styles = StyleSheet.create({
  agentTypeBtn: {
    flex: 1,
    width: 70,
    height: 70,
    backgroundColor: '#efefefab',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    aspectRatio:1/1
  },
  singleAgentBtn: {
    width: '100%',
    backgroundColor: '#efefefab',
    aspectRatio: 1 / 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  mapTitle: {
    height: 100,
    width: '100%',
    backgroundColor: '#efefefab',
    borderWidth: 1,
    borderColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapTitleName: {
    fontSize: 28,
    fontFamily: 'dinnextw1g',
    color: '#fff',
    textTransform: 'capitalize',
  },
  agentTitleName: {
    fontSize: 16,
    fontFamily: 'dinnextw1g',
    color: '#fff',
    textTransform: 'capitalize',
  },
  mapTitleNameList: {
    fontSize: 30,
    color: '#fff',
    fontFamily: 'dinnextw1g',
    textTransform: 'capitalize'
  },
  lockInBtn: {
    backgroundColor: '#ff4655',
    width: 140,
    height: 50,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection:'row'
  },
  lockInBtnText: {
    fontSize: 22,
    fontFamily: 'dinnextw1g_medium',
    color: '#fff'
  }
});

export default SelectionScreen;
