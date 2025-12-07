import { View, Text, ImageBackground, TouchableOpacity, Image, StyleSheet } from 'react-native'
import background from '../helpers/background';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import AntDesign from '@expo/vector-icons/AntDesign';
import React,{useContext} from 'react'
import AppContext from '../helpers/context';
import siteUrl from '../helpers/siteUrl';

const SettingsScreen = ({navigation}) => {
    const tabBarHeight = useBottomTabBarHeight();
    const { logoutSuccessful } = useContext(AppContext);

    return (
        <View style={{flex:1}}>
            <ImageBackground source={background.src} style={{flex:1}}>
            <View style={{backgroundColor:'#000000cc', flex:1, paddingBottom: tabBarHeight}}>
                <View style={{backgroundColor:'#efefefab', flexDirection:'row'}}>
                    <View style={{flex:1}}>
                        <TouchableOpacity onPress={()=>navigation.goBack()} style={{flex:1, justifyContent:'center',}}>
                            <Image source={require('../assets/back.png')} style={{width:15, height:15, marginLeft:15}} />
                        </TouchableOpacity>
                    </View>
                    <View style={{flex:2}}>
                        <Text style={{textAlign:'center', fontFamily:'dinnextw1g', color:'#fff', padding:10, fontSize:24}}>Settings</Text>
                    </View>
                    <View style={{flex:1}}>

                    </View>
                </View>
                <View style={{paddingVertical:10, paddingHorizontal:0, flex:1}}>
                    <View style={styles.card}>
                        <Text style={styles.pagelinkHeader}>Account</Text>
                        <View>
                            <TouchableOpacity style={styles.pageBtn} onPress={()=>navigation.navigate('ProfileScreen')}>
                                <Image
                                    source={{uri:`${siteUrl}/imgs/abilities/From_the_Shadows.webp`}}
                                    style={styles.settingsIcons}
                                />
                                <View style={{alignItems:'center', justifyContent:'space-between', flexDirection:'row', flex:1}}>
                                    <Text style={styles.pagelinks}>Profile</Text>
                                    <Text><AntDesign name="right" size={14} color="#fff" /></Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                        <View>
                            <TouchableOpacity style={styles.pageBtn} onPress={()=>navigation.navigate('PasswordScreen')}>
                                <Image
                                    source={{uri:`${siteUrl}/imgs/abilities/Lockdown.webp`}}
                                    style={styles.settingsIcons}
                                />
                                <View style={{alignItems:'center', justifyContent:'space-between', flexDirection:'row', flex:1}}>
                                    <Text style={styles.pagelinks}>Security</Text>
                                    <Text><AntDesign name="right" size={14} color="#fff" /></Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                    <View style={styles.card}>
                        <Text style={styles.pagelinkHeader}>More</Text>
                        <View>
                            <TouchableOpacity style={styles.pageBtn} onPress={()=>navigation.navigate('FeedbackScreen')}>
                                <Image
                                    source={{uri:`${siteUrl}/imgs/abilities/Neural_theft.webp`}}
                                    style={[styles.settingsIcons, {marginTop:4}]}
                                />
                                <View style={{alignItems:'center', justifyContent:'space-between', flexDirection:'row', flex:1}}>
                                    <Text style={styles.pagelinks}>Feedback</Text>
                                    <Text><AntDesign name="right" size={14} color="#fff" /></Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                        <View>
                            <TouchableOpacity style={styles.pageBtn} onPress={()=>navigation.navigate('HelpScreen')}>
                                <Image
                                    source={{uri:`${siteUrl}/imgs/abilities/Resurrection.webp`}}
                                    style={styles.settingsIcons}
                                />
                                <View style={{alignItems:'center', justifyContent:'space-between', flexDirection:'row', flex:1}}>
                                    <Text style={styles.pagelinks}>Help</Text>
                                    <Text><AntDesign name="right" size={14} color="#fff" /></Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                <View style={{marginBottom:50, alignItems:'center', justifyContent:'center'}}>
                    <TouchableOpacity style={styles.logoutBtn} onPress={logoutSuccessful}>
                        <Text style={styles.logoutText}>LOGOUT</Text>
                    </TouchableOpacity>
                </View>
            </View>
            </ImageBackground>
        </View>
    )
}

const styles = StyleSheet.create({
    pagelinkHeader:{
        color:'#fff',
        fontSize:18,
        marginBottom:8,
        fontFamily:'dinnextw1g',
    },
    pageBtn:{
        flexDirection:'row'
    },
    pagelinks:{
        color:'#fff',
        fontFamily:'dinnextw1g',
        paddingVertical:8,
        paddingHorizontal:6,
        marginBottom:3,
        fontSize:17
    },
    card:{
        backgroundColor:'#efefefab', 
        paddingVertical:12, 
        paddingHorizontal:15, 
        // borderRadius:10,
        marginVertical:10,
        borderWidth:1,
        borderColor:'#fff'
    },
    logoutBtn:{
        backgroundColor:'#f62e50', 
        paddingHorizontal:15, 
        paddingVertical:10
    },
    logoutText:{
        color:'#fff',
        fontSize:18
    },
    settingsIcons:{
        width:28, 
        height:28, 
        marginTop:3
    }
})

export default SettingsScreen