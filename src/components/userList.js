import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { FONTS, SIZES } from '../constants';

const UserList = ({title, onPress, count}) => {
  return (

    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.subTitle}>{count}</Text>
    </TouchableOpacity>
  );
};

export default UserList;

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(11, 3, 255, 1)',
    width: SIZES.width * 0.256,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SIZES.width * 0.02,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    marginVertical:5
  },
  cardTitle: {
    fontSize: SIZES.width * 0.03,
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
    elevation: 10,
    textTransform: 'uppercase',
  },
});
