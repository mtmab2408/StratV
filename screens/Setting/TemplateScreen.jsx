import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Image } from 'react-native';
import background from '../../helpers/background';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';

const TemplateScreen = ({ children, title }) => {
    const tabBarHeight = useBottomTabBarHeight();
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <ImageBackground source={background.src} style={{flex:1}}>
            <View style={{backgroundColor:'#000000cc', flex:1, paddingBottom: tabBarHeight}}>
                <View style={{backgroundColor:'#efefefab', flexDirection:'row'}}>
                    <View style={{flex:1}}>
                        <TouchableOpacity onPress={()=>navigation.navigate('SettingsScreen')} style={{flex:1, justifyContent:'center',}}>
                            <Image source={require('../../assets/back.png')} style={{width:15, height:15, marginLeft:15}} />
                        </TouchableOpacity>
                    </View>
                    <View style={{flex:2}}>
                        <Text style={{textAlign:'center', fontFamily:'dinnextw1g', color:'#fff', padding:10, fontSize:24}}>{title}</Text>
                    </View>
                    <View style={{flex:1}}>

                    </View>
                </View>
                <View style={{flex:1}}>
                {children}
                </View>
            </View>

            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    content: {
        flex: 1,
    },
});

export default TemplateScreen;
