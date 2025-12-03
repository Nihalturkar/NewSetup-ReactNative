import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { FONTS, SIZES } from '../constants';

const UserCount = ({title, onPress, count, customCard, customTitle, customSubTitle,customStyle}) => {
  const shineAnim = useRef(new Animated.Value(-1)).current;

  // useEffect(() => {
  //   const animate = () => {
  //     shineAnim.setValue(-1);
  //     Animated.loop(
  //       Animated.timing(shineAnim, {
  //         toValue: 1,
  //         duration: 2000,
  //         easing: Easing.linear,
  //         useNativeDriver: true,
  //       }),
  //     ).start();
  //   };

  //   animate();
  // }, []);

  const translateX = shineAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: [-SIZES.width, SIZES.width],
  });

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.cardContainer,customStyle]}>
        <Animated.View
          style={[
            styles.card3D,
            {
              transform: [
                {perspective: 1000},
                {rotateX: '5deg'},
                {rotateY: '5deg'},
              ],
            },
          ]}>
          <LinearGradient
            style={[styles.card, customCard]}
            colors={['rgba(0, 51, 255, 1)', 'rgba(0, 116, 165, 1)']}>
            <Text style={[styles.cardTitle, customTitle]}>{title}</Text>
            <Text style={[styles.subTitle, customTitle]}>{count}</Text>
          </LinearGradient>

          {/* Shining Layer */}
          <Animated.View
            style={[
              styles.shiningOverlay,
              {
                transform: [{translateX}],
              },
            ]}>
            <LinearGradient
              colors={['transparent', 'rgba(255,255,255,0.4)', 'transparent']}
              start={{x: 0, y: 0.5}}
              end={{x: 1, y: 0.5}}
              style={styles.shineGradient}
            />
          </Animated.View>
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
};

export default UserCount;

const styles = StyleSheet.create({
  cardContainer: {
    marginVertical: SIZES.height * 0.01,
  },

  card: {
    width: SIZES.width * 0.3,
    height: SIZES.height * 0.15,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SIZES.width * 0.025,
    marginHorizontal: SIZES.width * 0.008,
    borderRadius: 12,
  
  },
  cardTitle: {
    fontSize: SIZES.width * 0.033,
    ...FONTS.sixHundred,
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.4)',
    textShadowOffset: {width: 1, height: 1},
    textShadowRadius: 3,
  },

  subTitle: {
    fontSize: SIZES.width * 0.06,
    ...FONTS.eightHundred,
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: {width: 2, height: 3},
    textShadowRadius: 6,
    letterSpacing: 1,
    marginTop: SIZES.height*0.012,
    elevation: 10,
    textTransform: 'uppercase',
  },

  shiningOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
  },
  shineGradient: {
    width: SIZES.width * 0.5,
    height: '100%',
  },
});
