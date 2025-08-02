import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Notification from '../screens/notifications';

import { TouchableOpacity, Text, View, Alert, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/Slices/authSlice';
import BottomTabs from './BottomTabNavigator';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = ({ navigation }) => {
  const dispatch = useDispatch();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => dispatch(logout()) },
    ]);
  };

  return (
    <View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 20 }}>
      <Text style={styles.title}>Menu</Text>

      <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Home')}>
        <Text>🏠 Home</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Notifications')}>
        <Text>🔔 Notifications</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Profile')}>
        <Text>👤 Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Settings')}>
        <Text>⚙️ Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.item, { marginTop: 'auto' }]} onPress={handleLogout}>
        <Text>🚪 Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawerContent {...props} />}>
      <Drawer.Screen name="Home" component={BottomTabs} />
      <Drawer.Screen name="Notifications" component={Notification} />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  item: { paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#ddd' },
});

export default DrawerNavigator;
