import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import HomeScreen from '../screens/HomeScreen';
import BottomTabs from '../navigation/BottomTabNavigator';
import LoginScreen from '../screens/Login';

const Stack = createNativeStackNavigator();

const Root = () => {
  const token = useSelector(state => state.auth.token);
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {token ? (
        <Stack.Screen name="BottomTab" component={BottomTabs} />
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
    </Stack.Navigator>
  );
};

export default Root;
