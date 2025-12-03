import { configureStore } from '@reduxjs/toolkit';
import authReducer, { authApiSlice } from './Slices/authSlice';
import { DashBoardApiSlice } from './Slices/DashBoardSlice';
import { AIApi } from './Slices/aiApiSlice';
import { fullFormApi } from './Slices/fullFormApiSlice';
import { grApi } from './Slices/grApiSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApiSlice.reducerPath]: authApiSlice.reducer,
    [DashBoardApiSlice.reducerPath]: DashBoardApiSlice.reducer,
    [AIApi.reducerPath]:AIApi.reducer,
    [fullFormApi.reducerPath]:fullFormApi.reducer,
    [grApi.reducerPath]:grApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApiSlice.middleware,
      DashBoardApiSlice.middleware,
      AIApi.middleware,
      fullFormApi.middleware,
      grApi.middleware
    ),
  preloadedState: {
    auth: {
      token: null,
      user: null,
    },
  },
});

export default store;
