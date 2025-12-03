import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ExclamationCircleIcon } from 'react-native-heroicons/outline';
import { SIZES } from '../constants';

const EmptyContainer = ({
  message = 'data not found',
  icon: Icon = ExclamationCircleIcon,
  iconSize = 100,
  iconColor = '#999',
}) => {
  return (
    <View style={[styles.container]}>
      <Icon size={iconSize} color={iconColor} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

export default EmptyContainer;

const styles = StyleSheet.create({
  container: {
    height:SIZES.height*.7,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    paddingHorizontal: 20,
  },
  text: {
    fontSize: SIZES.width*.045,
    color: '#777',
    textAlign: 'center',
    marginTop: 10,
  },
});
