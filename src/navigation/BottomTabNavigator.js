// src/navigation/BottomTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as Icons from 'react-native-heroicons/solid';
import { useAppTheme } from '../utils/useAppTheme';
import HomeScreen from '../screens/HomeScreen';
import Notification from '../screens/notifications';
import Dashboard from '../screens/Dashboard';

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
            case 'Profile':
              IconComponent = Icons.UserIcon;
              break;
            case 'Notifications':
              IconComponent = Icons.BellIcon;
              break;
            case 'Dashboard':
              IconComponent = Icons.ChartBarIcon;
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
      <Tab.Screen name="Notifications" component={Notification} />
      <Tab.Screen name="Dashboard" component={Dashboard} />
    </Tab.Navigator>
  );
};

export default BottomTabs;
