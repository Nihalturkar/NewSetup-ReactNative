import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from '../screens/Login';
import StackNavigator from '../navigation/StackNavigator';
import { setCredentials } from '../redux/Slices/authSlice';
import LoadingIndicator from '../components/Loading';

const Stack = createNativeStackNavigator();

const Root = () => {
  const dispatch = useDispatch();
  const token = useSelector(state => state?.auth?.token);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('@USER_TOKEN');
        if (storedToken) {
          dispatch(setCredentials({ token: storedToken }));
        }
      } catch (error) {
        console.log("Error loading token:", error);
      } finally {
        setLoading(false);
      }
    };

    loadToken();
  }, [dispatch]);

  if (loading) {
    return <LoadingIndicator />; 
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {token ? (
        <Stack.Screen name="StackNavigator" component={StackNavigator} />
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
    </Stack.Navigator>
  );
};

export default Root;
