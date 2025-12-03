import {
  View, Text, Image, StatusBar,
  ImageBackground, SafeAreaView, ToastAndroid,
  KeyboardAvoidingView, Platform,
  ScrollView
} from 'react-native';
import React, { useEffect, useState } from 'react';
import styles from './styles';
import { COLORS, images, SIZES } from '../../constants';
import { useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomInput from '../../components/CustomInput';
import ButtonMain from '../../components/ButtonMain';
import { setCredentials, useLoginUserMutation, useVerifyOtpMutation } from '../../redux/Slices/authSlice';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dataloading, setDataLoading] = useState(false);
  const dispatch = useDispatch();
  const [login, { isLoading: loading }] = useLoginUserMutation();
  const [VerifyOtp, { isLoading: otploading }] = useVerifyOtpMutation();
  const fcmTokenForApp = "12345";

  useEffect(() => {
    const loadSavedCredentials = async () => {
      try {
        const savedCredentials = await AsyncStorage.getItem("@USER_CREDENTIALS");
        if (savedCredentials) {
          const { email, password } = JSON.parse(savedCredentials);
          setEmail(email);
          setPassword(password);
        }
      } catch (error) {
        console.log("Error loading saved credentials:", error);
      }
    };

    dispatch(setCredentials({ token: null, userId: null }));
    loadSavedCredentials();
  }, []);

  const handleLogin = async () => {
    if (!email || !password) return;

    try {
      const result = await login({
        data: { email, password, fcmTokenForApp },
        status: false,
      }).unwrap();
      if (result?.success) {
        const res = await VerifyOtp({ email:email, otp1: "7539", otp2: "9517" }).unwrap();
        if (res?.success) {
          dispatch(setCredentials({
            token: res?.data?.token,
            userId: res?.data?._id,
          }));
        }
        await AsyncStorage.setItem("@USER_CREDENTIALS", JSON.stringify({ email, password }));
      }
    } catch (error) {
      console.log('Login error:', error);
      ToastAndroid.show(
        error?.data?.message || 'Login failed',
        ToastAndroid.SHORT
      );
    } finally {
      setDataLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.imageContainer}>
            <Image source={images.deepakSir} style={styles.deepakSir} resizeMode='contain' />
          </View>

          <View style={styles.loginInputs}>
            <Text style={styles.title}>Login</Text>

            <CustomInput
              placeholder={'User name/Email'}
              value={email}
              onChangeText={setEmail}
              icon={images.deepakSir}
              inputStyle={{
                textTransform: 'lowercase',
                backgroundColor: 'transparent',
              }}
            />
            <CustomInput
              placeholder={'Password'}
              imageIcon={images.pass}
              value={password}
              icon={images.pass}
              isPassword
              onChangeText={setPassword}
              style={styles.input}
            />

            <View style={styles.buttonContainer}>
              <ButtonMain
                title={'Log In'}
                onPress={handleLogin}
                Loading={loading || otploading}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;
