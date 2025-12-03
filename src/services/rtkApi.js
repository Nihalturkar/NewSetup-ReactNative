
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { logout } from '../redux/Slices/authSlice';
import store from '../redux/store';
import { ToastAndroid } from 'react-native';

export const http2 = 'https://mxyvideobucket.s3.ap-south-1.amazonaws.com/'

export const awsBucket = 'https://mxyvideobucket.s3.ap-south-1.amazonaws.com/'

const baseQuery = fetchBaseQuery({
  baseUrl: `https://server.mooxy.co.in/api`,
  prepareHeaders: async (headers) => {
    try {
      const stateToken = store.getState()?.auth?.token;
      const asyncToken = await AsyncStorage.getItem('@USER_TOKEN');
      const finalToken = stateToken || asyncToken;

      if (finalToken) {
        headers.set('Authorization', finalToken);
      }

      return headers;
    } catch (err) {
      console.error('Error setting Authorization header:', err);
      return headers;
    }
  },
});

const http = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error) {
    const { status, data } = result.error;

    if (
      status === 401 ||
      status === 403 ||
      data?.message === 'jwt expired'
    ) {
      await AsyncStorage.removeItem('@USER_TOKEN')
        store.dispatch(logout());
    }

     if (status === 502 || status === 504) {
    console.warn('Server error detected (502/504), logging out...');
    ToastAndroid.show('Server Not Responding ',ToastAndroid.TOP)
    api.dispatch(logout());
  }
  }

  return result;
};

export default http;
