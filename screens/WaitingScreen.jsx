import React from 'react'
import { View, Image, ImageBackground, StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const duration = 1500;
const easing = Easing.inOut(Easing.ease);

import background from '../helpers/background';

const WaitingScreen = () => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  React.useEffect(() => {
    // Start the pulsing animation
    scale.value = withRepeat(
      withTiming(1.2, { duration, easing }),
      -1,
      true // Reverse on repeat for pulsing effect
    );
    
    opacity.value = withRepeat(
      withTiming(0.7, { duration, easing }),
      -1,
      true // Reverse on repeat for fading effect
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground source={background.src} style={{ flex: 1 }}>
        <View style={{ flex: 1, backgroundColor: '#000000cc', alignItems: 'center', justifyContent: 'center' }}>
          <Animated.View style={[animatedStyle, styles.box]}>
            <Image
              source={require('../assets/logo.png')}
              style={{ width: 210,height:218 }}
            />
          </Animated.View>
        </View>
      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  box: {
    justifyContent: 'center',
    alignItems: 'center',
  }
})

export default WaitingScreen
