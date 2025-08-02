import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  useColorScheme,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { login } from '../../redux/Slices/authSlice';
import { darkTheme, lightTheme, SIZES, FONTS } from '../../constants/theme';
import { images } from '../../constants';

const LoginScreen = () => {
  const [pin, setPin] = useState('');
  const dispatch = useDispatch();
  const colorScheme = useColorScheme();
  const COLORS = colorScheme === 'dark' ? darkTheme : lightTheme;

  const handleLogin = () => {
    if (pin === '1234') {
      dispatch(login('demo_token_123'));
    } else {
      alert('Invalid PIN');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.container, { backgroundColor: COLORS.background }]}
    >
      <Image
        source={images.verify}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={[styles.title, { color: COLORS.primary }]}>Enter your MPIN</Text>
      <Text style={[styles.subtitle, { color: COLORS.gray50 }]}>
        Secure access with your 4-digit PIN
      </Text>

      <TextInput
        value={pin}
        onChangeText={setPin}
        keyboardType="number-pad"
        maxLength={4}
        style={[styles.input, { backgroundColor: COLORS.lightGray10, borderColor: COLORS.gray20, color: COLORS.text }]}
        secureTextEntry
        placeholder="••••"
        placeholderTextColor={COLORS.gray70}
      />

      <TouchableOpacity onPress={handleLogin} style={[styles.loginBtn, { backgroundColor: COLORS.primary }]} disabled={!pin}>
        <Text style={[styles.loginText, { color: COLORS.white }]}>Login</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  image: {
    width: SIZES.width * 0.6,
    height: SIZES.height * 0.3,
    marginBottom: 20,
  },
  title: {
    fontSize: SIZES.h2,
    fontFamily: FONTS.semiBold,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: SIZES.body4,
    fontFamily: FONTS.regular,
    marginBottom: 30,
  },
  input: {
    width: '60%',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderRadius: 10,
    fontSize: SIZES.h2,
    textAlign: 'center',
    letterSpacing: 10,
    fontFamily: FONTS.medium,
    marginBottom: 30,
  },
  loginBtn: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  loginText: {
    fontSize: SIZES.h4,
    fontFamily: FONTS.bold,
    letterSpacing: 1,
  },
});

export default LoginScreen;
