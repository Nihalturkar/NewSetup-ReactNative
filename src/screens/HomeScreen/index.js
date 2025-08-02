import React from 'react';
import { View, Text } from 'react-native';
import { useAppTheme } from '../../utils/useAppTheme';

const HomeScreen = () => {
  const { COLORS, FONTS, SIZES } = useAppTheme();

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: SIZES.h2, color: COLORS.text, fontFamily: FONTS.semiBold }}>
        Dynamic Theme Working!
      </Text>
    </View>
  );
};

export default HomeScreen;
