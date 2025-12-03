import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme, SIZES, FONTS, normalize, COLORS } from '../constants/theme';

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
      background: COLORS.darkBackground,
      text: COLORS.white,
      primary: '#007bff',
      tabActive: '#007bff',
      tabInactive: 'white',
    },
  };
};
