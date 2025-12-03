import React, { useState } from 'react';
import {
  View,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { COLORS, SIZES, FONTS, images } from '../constants';

const CustomInput = ({
  value,
  onChangeText,
  placeholder,
  inputStyle,
  mainStyle,
  icon = images.users,
  isPassword = false,
  customEyeIcon, // optional eye icon
}) => {
  const [secureTextEntry, setSecureTextEntry] = useState(isPassword);

  return (
    <View style={[styles.container, mainStyle]}>
      {/* Left Icon */}
      {icon && (
        <Image
          source={icon}
          style={styles.leftIcon}
          resizeMode="contain"
        />
      )}

      {/* Input Field */}
      <TextInput
        style={[styles.input, inputStyle]}
        onChangeText={onChangeText}
        value={value}
        placeholder={placeholder}
        placeholderTextColor={COLORS.gray30}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
      />

      {/* Password Toggle */}
      {isPassword && (
        <TouchableOpacity
          style={styles.eyeWrapper}
          activeOpacity={0.6}
          onPress={() => setSecureTextEntry(!secureTextEntry)}
        >
          <Image
            source={
              customEyeIcon
                ? customEyeIcon
                : secureTextEntry
                ? images.passwordSecurity
                : images.passwordSecurityTwo
            }
            style={styles.eyeIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.white,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    marginVertical: SIZES.width * 0.02,
    paddingHorizontal: SIZES.width * 0.03,
    width: SIZES.width * 0.8,
    alignSelf: 'center',
    height: SIZES.height * 0.08,
  },
  leftIcon: {
    width: SIZES.width * 0.05,
    height: SIZES.width * 0.05,
    marginRight: SIZES.width * 0.03,
    tintColor: '#1C274C',
  },
  input: {
    flex: 1,
    color: COLORS.black,
    backgroundColor: 'transparent',
    fontSize: SIZES.width * 0.038,
    fontFamily: FONTS.regular,
  },
  eyeWrapper: {
    padding: SIZES.width * 0.01,
  },
  eyeIcon: {
    width: SIZES.width * 0.05,
    height: SIZES.width * 0.05,
    tintColor: '#1C274C',
  },
});

export default CustomInput;
