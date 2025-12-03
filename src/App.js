import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { useColorScheme, StatusBar } from 'react-native';
import Root from './root';
import { Provider } from 'react-redux';
import store from './redux/store';
import { backColor, COLORS } from './constants';

export default function App() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  

  return (
    <Provider store={store}>
      <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
        <StatusBar
          barStyle='light-content'
          backgroundColor={COLORS.darkBackground} />
        <Root />
      </NavigationContainer>
    </Provider>
  );
}
