import { createSlice } from "@reduxjs/toolkit";
import { createApi } from "@reduxjs/toolkit/query/react";
import http from "../../services/rtkApi";
import AsyncStorage from "@react-native-async-storage/async-storage";

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: null,
  },
   reducers: {
    setCredentials: (state, action) => {
      const { token, userId } = action.payload;
      state.token = token;
      state.userId = userId;
      
      AsyncStorage.setItem('@USER_TOKEN', token);
      AsyncStorage.setItem('@USER_ID', userId);
    },
    logout:(state) => {
      state.token = null;
      state.userId = null;
      
      AsyncStorage.removeItem('@USER_TOKEN');
      AsyncStorage.removeItem('@USER_ID');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;

export const authApiSlice = createApi({
  reducerPath: "authApi",
  baseQuery: http,
  endpoints: (builder) => ({
    loginUser: builder.mutation({
      query: ({data}) => {
        return{
        url: "admin",
        method: "POST",
        body: data,
        }
      },
    }),
    VerifyOtp: builder.mutation({
      query: (data) => {
        return{
        url: "verifyOtpForAdmin",
        method: "POST",
        body: data,
        }
      },
    }),
     getStaff: builder.query({
      query: (staffId) => {
        return {
          url: `staff/getStaffById/${staffId}`,
        };
      },
    }),
  }),
});

export const {useLoginUserMutation, useVerifyOtpMutation,useGetStaffQuery} = authApiSlice;
