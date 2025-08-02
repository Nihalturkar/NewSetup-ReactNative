import { Dimensions, PixelRatio, useColorScheme } from 'react-native';

const { width, height } = Dimensions.get('window');
const scale = width / 375;
export const normalize = (size) => Math.round(PixelRatio.roundToNearestPixel(size * scale));

export const COLORS = {
  primary: '#4d50eeff',
  primary2: '#005C97',
  lightblue: '#F1F5FF',
  yellow: 'rgb(253, 203,15)',
  blue: 'blue',
  lightCyan: '#eaf0f4',
  lightblue2: '#ECF8FF',
  lightyellow: 'rgba(252, 248, 237, 1)',
  lightgray1: '#F5F5F5',
  lightgray2: '#D9D9D9',
  lightblue1: '#DBDFFF',
  pink: 'rgba(201, 44, 81, 1)',
  green: 'rgba(52, 161, 34, 1)',
  red: 'rgba(229, 55, 55, 1)',
  border: '#CEC4C4',
  prime: '#EC2F07',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#F5F5F5',
  gray1: 'rgba(101, 98, 98, 1)',
  gray10: '#D9D9D9',
  gray20: 'rgba(217, 217, 217, 1)',
  gray30: 'rgba(147, 147, 147, 1)',
  gray40: '#999999',
  gray50: '#7F7F7F',
  gray60: '#666666',
  gray70: '#4C4C4C',
  gray80: '#333333',
  gray85: '#242526',
  gray90: '#191919',
  lightGray: '#C1C1C1',
  lightGray1: '#DDDDDD',
  lightGray10: 'rgba(242, 242, 242, 1)',
  lightGray31: 'rgba(196, 196, 196, 0.31)',
  green10: 'rgba(30, 125, 40, 1)',
  green1: 'rgba(71, 183, 43, 1)',
  transparent: 'transparent',
  transparentWhite1: 'rgba(255, 255, 255, 0.1)',
  transparentWhite2: 'rgba(255, 255, 255, 0.2)',
  transparentWhite3: 'rgba(255, 255, 255, 0.3)',
  transparentBlack1: 'rgba(0, 0, 0, 0.1)',
  transparentBlack2: 'rgba(0, 0, 0, 0.2)',
  transparentBlack3: 'rgba(0, 0, 0, 0.3)',
  transparentBlack4: 'rgba(0, 0, 0, 0.4)',
  transparentBlack5: 'rgba(0, 0, 0, 0.5)',
  transparentBlack7: 'rgba(0, 0, 0, 0.7)',
  darkBackground: '#121212',
  darkText: '#949494ff',
};

export const lightTheme = {
  background: COLORS.white,
  text: COLORS.black,
  ...COLORS,
};

export const darkTheme = {
  background: COLORS.darkBackground,
  text: COLORS.darkText,
  ...COLORS,
};

export const SIZES = {
  base: 8,
  radius: 12,
  padding: 24,
  margin: 20,

  largeTitle: normalize(40),
  h1: normalize(30),
  h2: normalize(24),
  h3: normalize(20),
  h4: normalize(16),
  h5: normalize(14),
  body1: normalize(20),
  body2: normalize(18),
  body3: normalize(16),
  body4: normalize(14),
  body5: normalize(12),

  width,
  height,
};

export const FONTS = {
  black: 'Montserrat-Black',
  extraBold: 'Montserrat-ExtraBold',
  bold: 'Montserrat-Bold',
  semiBold: 'Montserrat-SemiBold',
  medium: 'Montserrat-Medium',
  regular: 'Montserrat-Regular',
  light: 'Montserrat-Light',
  thin: 'Montserrat-Thin',
};
