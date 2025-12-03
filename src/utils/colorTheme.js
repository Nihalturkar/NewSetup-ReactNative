import { useColorScheme } from "react-native";
import { COLORS } from "../constants";

const scheme = useColorScheme(); 

const isDarkMode = scheme === 'dark';

export const backgroundColor = isDarkMode ? COLORS.darkBackground : COLORS.white;
export const textColor = isDarkMode ? COLORS.white : COLORS.black;
export const inputBackgroundColor = isDarkMode ? COLORS.darkBackground : COLORS.lightGray10;
export const borderColor = isDarkMode ? COLORS.gray20 : COLORS.lightGray;
