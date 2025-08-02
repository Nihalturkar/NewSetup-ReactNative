import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme, SIZES, FONTS, normalize } from '../constants/theme';

export const useAppTheme = () => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return {
    isDark,
    theme: isDark ? darkTheme : lightTheme,
    COLORS: isDark ? darkTheme : lightTheme,
    SIZES,
    FONTS,
    normalize,
     colors: {
      background: isDark ? '#000' : '#fff',
      text: isDark ? '#fff' : '#000',
      primary: '#007bff',
      tabActive: '#007bff',
      tabInactive: 'gray',
    },
  };
};
