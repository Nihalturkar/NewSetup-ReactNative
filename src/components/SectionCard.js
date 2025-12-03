import React, { useRef } from 'react';
import { TouchableOpacity, Text, Animated } from 'react-native';
import { FONTS, SIZES, COLORS } from '../constants';

const SectionCard = ({ title, color, onPress, Icon }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.8}
        style={{
          width: SIZES.width * 0.44,
          backgroundColor: color,
          borderRadius: SIZES.radius * 1.6,
          paddingVertical: SIZES.base * 3,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: SIZES.base * 2,
          shadowColor: color,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 6,
        }}
      >
        {Icon && <Icon color={COLORS.white} size={32} style={{ marginBottom: 8 }} />}
        <Text
          style={{
            fontSize: SIZES.width * 0.04,
            color: COLORS.white,
            fontFamily: FONTS.semiBold,
            textAlign: 'center',
          }}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default SectionCard;
