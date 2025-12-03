// src/screens/HomeScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '../../utils/useAppTheme';
import { COLORS } from '../../constants';

const Notification = () => {

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={{ color: COLORS.text }}>🏠 Home Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
  },
});

export default Notification;
