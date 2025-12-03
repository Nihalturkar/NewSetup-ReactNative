import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground, StyleSheet } from 'react-native';
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import { useAppTheme } from '../../utils/useAppTheme';
import { images } from '../../constants';

const UserSection = ({ navigation }) => {

  return (
    <View style={[styles.container,{backgroundColor: COLORS.darkBackground }]}>
      <Text style={[styles.heading, { fontFamily: FONTS.semiBold, color: COLORS.white }]}>
        User Section
      </Text>

      <ImageBackground
        source={images.users} 
        imageStyle={styles.imageStyle}
        style={styles.card}
      >
        <TouchableOpacity
          onPress={() => navigation.navigate('UserDashboard')}
          style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.3)' }]}
        >
          <Text style={[styles.cardText, { color: COLORS.white }]}>
            User Dashboard
          </Text>
        </TouchableOpacity>
      </ImageBackground>

      <ImageBackground
        source={images.calender} 
        imageStyle={styles.imageStyle}
        style={styles.card}
      >
        <TouchableOpacity
          onPress={() => navigation.navigate('UserCalendarDashboard')}
          style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.3)' }]}
        >
          <Text style={[styles.cardText, { color: COLORS.white }]}>
            Calendar-wise User Dashboard
          </Text>
        </TouchableOpacity>
      </ImageBackground>
      <ImageBackground
        source={images.searchUser} 
        imageStyle={styles.imageStyle}
        style={styles.card}
      >
        <TouchableOpacity
          onPress={() => navigation.navigate('FindUsers')}
          style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.3)' }]}
        >
          <Text style={[styles.cardText, { color: COLORS.white }]}>
            Find User
          </Text>
        </TouchableOpacity>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: SIZES.h2,
    marginBottom: 20,
    textAlign: 'center',
    marginBottom: SIZES.height*.05,
  },
  card: {
    height: SIZES.height*.25,
    marginBottom: SIZES.height*.02,
    borderRadius: 12,
    overflow: 'hidden',
  },
  imageStyle: {
    borderRadius: 12,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardText: {
    fontSize: SIZES.h3,
    fontFamily: FONTS.bold
  },
});

export default UserSection;
