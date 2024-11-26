import 'react-native-gesture-handler';
import 'react-native-reanimated'
import React, { useEffect, useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text} from 'react-native';
import AppNavigator from './navigation/AppNavigator';
import { enableScreens } from 'react-native-screens';
import * as Font from 'expo-font';
import WaitingScreen from './screens/WaitingScreen';
import background from './helpers/background';
import { Provider } from 'react-redux';
import store from './redux/store';
import * as ScreenOrientation from 'expo-screen-orientation';
import { MenuProvider } from 'react-native-popup-menu';
import { ToastProvider } from 'react-native-toast-notifications';

const fetchFonts = () => {

  
  return Font.loadAsync({
    'dinnextw1g': require('./assets/fonts/dinnextw1g.otf'),
    'dinnextw1g_ultralight': require('./assets/fonts/dinnextw1g_ultralight.otf'),
    'dinnextw1g_light': require('./assets/fonts/dinnextw1g_light.otf'),
    'dinnextw1g_medium': require('./assets/fonts/dinnextw1g_medium.otf'),
    'dinnextw1g_bold': require('./assets/fonts/dinnextw1g_bold.otf'),
  });
};

export default function App() {
  enableScreens();
  
  const img = `./assets/background_images/${background}`;

  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    const loadFonts = async () => {
      await fetchFonts();
      setFontLoaded(true);
    };

    loadFonts();

    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
  }, []);

  if (!fontLoaded) {
    return <WaitingScreen />;
  }


  return (
    <SafeAreaProvider
    style={{...styles.container}}>
      <SafeAreaView style={{...styles.container}}>
        <ToastProvider>
          <Provider store={store}>
            <MenuProvider>
              <AppNavigator />
            </MenuProvider>
          </Provider>
        </ToastProvider>
      </SafeAreaView>
    </SafeAreaProvider>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
