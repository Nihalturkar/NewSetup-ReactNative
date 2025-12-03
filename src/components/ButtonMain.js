import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { COLORS, SIZES } from '../constants';

const ButtonMain = ({
  onPress,
  title = 'Button',
  btnstyle = {},
  textStyle = {},
  Loading = false,
  loaderColor = COLORS.primary,
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, btnstyle, disabled && styles.disabled]}
      onPress={onPress}
      disabled={Loading || disabled}
      activeOpacity={0.8}
    >
      {Loading ? (
        <ActivityIndicator size={25} color={loaderColor} />
      ) : (
        <Text style={[styles.buttonText, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: SIZES.width * 0.8,
    height: SIZES.height * 0.07,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#242155',
    flexDirection: 'row',
    alignSelf: 'center',
  },
  buttonText: {
    color: '#262E61',
    fontSize: SIZES.width * 0.035,
    fontWeight: 'bold',
  },
  disabled: {
    opacity: 0.6,
  },
});

export default ButtonMain;
