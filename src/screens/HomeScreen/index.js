import React, { useEffect, useState } from 'react';
import { View, ScrollView, Text, TouchableOpacity } from 'react-native';
import { COLORS, SIZES, FONTS } from '../../constants';
import { useLazyGetuserDataQuery } from '../../redux/Slices/DashBoardSlice';
import LoadingIndicator from '../../components/Loading';
import { useDispatch } from 'react-redux';
import { logout } from '../../redux/Slices/authSlice';
import SectionCard from '../../components/SectionCard';
import SimpleBarGraph from '../../components/SimpleBarGraph';
import {
  ArrowLeftEndOnRectangleIcon,
  UserGroupIcon,
  DocumentTextIcon,
  CpuChipIcon,
  VideoCameraIcon,
  CalendarDaysIcon,
  BoltIcon,
} from 'react-native-heroicons/outline';

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const [Data, SetData] = useState([]);

  const [getUserData, { data, isFetching }] = useLazyGetuserDataQuery();

  const FetchData = async () => {
    try {
      const res = await getUserData({ userPage: 1, loginPage: 1 }).unwrap();
      SetData(res?.uniqueLoginsByDate);
    } catch (err) {
      console.error("API error:", err);
    }
  };

  useEffect(() => {
    FetchData();
  }, []);

  const sections = [
    { title: 'Users', color: '#6366F1', navigation: "UserSection", icon: UserGroupIcon },
    { title: 'Full Forms', color: '#EF4444', navigation: "FullForm", icon: DocumentTextIcon },
    { title: 'AI Models', color: '#8B5CF6', navigation: "AiHome", icon: CpuChipIcon },
    { title: 'Diode GR', color: '#06B6D4', navigation: "GrBrands", icon: BoltIcon },
    { title: 'Bookings', color: '#84CC16', navigation: "BookingSection", icon: CalendarDaysIcon },
    { title: 'Videos', color: '#0EA5E9', navigation: "VideoSection", icon: VideoCameraIcon },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: COLORS.darkBackground }} showsVerticalScrollIndicator={false}>
      {isFetching ? (
        <LoadingIndicator customstyle={{ height: SIZES.height }} />
      ) : (
        <View style={{ padding: 16 }}>
          {/* Header */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: SIZES.width * 0.05, fontFamily: FONTS.semiBold, color: COLORS.white }}>
              Welcome, Admin 👋
            </Text>
            <TouchableOpacity onPress={() => dispatch(logout())}>
              <ArrowLeftEndOnRectangleIcon color={COLORS.white} size={28} />
            </TouchableOpacity>
          </View>

          {/* Section Cards */}
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              marginTop: 20,
              marginBottom: 30,
            }}
          >
            {sections.map((item, index) => (
              <SectionCard
                key={index}
                title={item.title}
                color={item.color}
                Icon={item.icon}
                onPress={() => navigation.navigate(item.navigation)}
              />
            ))}
          </View>

          {/* User Data Graph */}
          <SimpleBarGraph data={Data?.data} onPress={() => navigation.navigate("UserDashboard")} navigation={navigation} />
        </View>
      )}
    </ScrollView>
  );
};

export default HomeScreen;
