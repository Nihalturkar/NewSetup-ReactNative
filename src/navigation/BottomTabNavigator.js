// src/navigation/BottomTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as Icons from 'react-native-heroicons/solid';
import { useAppTheme } from '../utils/useAppTheme';
import HomeScreen from '../screens/HomeScreen';
import Notification from '../screens/notifications';
import Dashboard from '../screens/Dashboard';
import UserSection from '../screens/UserSection';
import VideoSection from '../screens/VideoSection';
import StaffSection from '../screens/StaffSection';

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  const { colors } = useAppTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size, focused }) => {
          let IconComponent;
          switch (route.name) {
            case 'Home':
              IconComponent = Icons.HomeIcon;
              break;
            case 'UserSection':
              IconComponent = Icons.UserIcon;
              break;
            case 'Notifications':
              IconComponent = Icons.BellIcon;
              break;
            case 'VideoSection':
              // IconComponent = Icons.ChartBarIcon;
              IconComponent = Icons.VideoCameraIcon;
              break;
            case 'StaffSection':
              IconComponent = Icons.CalculatorIcon;
              break;
            default:
              IconComponent = Icons.QuestionMarkCircleIcon;
          }
          return <IconComponent color={focused ? colors.tabActive : colors.tabInactive} size={size || 24} />;
        },
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.background },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="UserSection" component={UserSection} />
      <Tab.Screen name="VideoSection" component={VideoSection} />
      <Tab.Screen name="StaffSection" component={StaffSection} />
    </Tab.Navigator>
  );
};

export default BottomTabs;
