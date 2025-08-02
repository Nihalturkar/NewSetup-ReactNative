import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './Slices/authSlice'
const store = configureStore({
  reducer: {
    auth: rootReducer,
  },
  // Add initial state to prevent undefined errors
  preloadedState: {
    auth: {
      token: null,
      user: null,
    }
  }
});

export default store;