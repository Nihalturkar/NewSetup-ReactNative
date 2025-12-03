import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { useGetAllBookingQuery } from '../../redux/Slices/DashBoardSlice';
import { formatMonth } from '../../utils/date';
import LoadingIndicator from '../../components/Loading';
import { COLORS, SIZES, FONTS } from '../../constants';
import { CalendarDaysIcon, ClipboardDocumentCheckIcon, XCircleIcon, ArrowPathIcon, UserGroupIcon, AcademicCapIcon } from 'react-native-heroicons/outline';
import { ChevronDownIcon } from 'react-native-heroicons/solid';

const BookingSections = ({ navigation }) => {
  const { data: bookingsResponse, isLoading, isError, error } = useGetAllBookingQuery();
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0);

  const allData = bookingsResponse?.data || [];
  const selectedMonthData = allData[selectedMonthIndex] || null;

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            Error: {error?.data?.message || 'Failed to load bookings'}
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleNextMonth = () => {
    if (selectedMonthIndex < allData.length - 1) setSelectedMonthIndex(selectedMonthIndex + 1);
  };
  const handlePrevMonth = () => {
    if (selectedMonthIndex > 0) setSelectedMonthIndex(selectedMonthIndex - 1);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: COLORS.darkBackground }]}>
      {isLoading ? (
        <LoadingIndicator />
      ) : (
        <ScrollView style={styles.innerContainer} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 10 }}>
            <Text style={{ fontSize: SIZES.width * 0.05, fontFamily: FONTS.semiBold, color: COLORS.white }}>
              📊 Booking Dashboard
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('BookingList')}>
              <CalendarDaysIcon size={28} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {/* Total Bookings (All-Time) */}

          <TouchableOpacity
            style={{
              backgroundColor: COLORS.primary2,
              padding: 20,
              borderRadius: 16,
              marginBottom: 20,
              shadowColor: COLORS.primary2,
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 5,
            }}
            onPress={() => navigation.navigate('BookingList', { mode: 'all' })} // 👈 pass mode=all
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <UserGroupIcon size={32} color={COLORS.white} />
              <Text
                style={{
                  color: COLORS.white,
                  fontSize: SIZES.h3,
                  fontFamily: FONTS.bold,
                  marginLeft: 12,
                }}
              >
                Total Bookings Till Now
              </Text>
            </View>
            <Text
              style={{
                color: COLORS.white,
                fontSize: SIZES.width * 0.09,
                fontFamily: FONTS.bold,
                marginTop: 10,
                textAlign: 'center',
              }}
            >
              {allData.reduce((sum, m) => sum + (m?.totalCount || 0), 0)}
            </Text>
          </TouchableOpacity>


          {/* Month Selection */}
          {selectedMonthData ? (
            <>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 12,
                }}
              >
                <TouchableOpacity onPress={handlePrevMonth} style={{backgroundColor:COLORS.lightGray31,padding:5,borderRadius:5}}>
                  <Text style={{ color: COLORS.white, fontSize: 16 }}>{'← Prev'}</Text>
                </TouchableOpacity>
                <Text style={{ color: COLORS.white, fontSize: 18, fontFamily: FONTS.bold }}>
                  {formatMonth(selectedMonthData?.month)}
                </Text>
                <TouchableOpacity onPress={handleNextMonth} style={{backgroundColor:COLORS.lightGray31,padding:2,borderRadius:5}}>
                  <Text style={{ color: COLORS.white, fontSize: 16 }}>{'Next →'}</Text>
                </TouchableOpacity>
              </View>

              {/* Month Summary Box */}
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => navigation.navigate('BookingList', { mode: 'month', month: selectedMonthData?.month })}
                style={{
                  backgroundColor: COLORS.white,
                  borderRadius: 20,
                  padding: 16,
                  marginBottom: 20,
                  shadowColor: COLORS.primary,
                  shadowOpacity: 0.1,
                  shadowRadius: 8,
                  elevation: 4,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
                  <CalendarDaysIcon size={28} color={COLORS.primary} />
                  <Text
                    style={{
                      fontSize: SIZES.h4,
                      fontFamily: FONTS.semiBold,
                      color: COLORS.primary,
                      marginLeft: 8,
                    }}
                  >
                    {formatMonth(selectedMonthData?.month)} Summary
                  </Text>
                </View>
                <TouchableOpacity style={{ flexDirection: 'row',alignItems:'center',justifyContent:'center', backgroundColor:COLORS.green,width:SIZES.width*.3,borderRadius:5,padding:5}} activeOpacity={.9}
                onPress={() => navigation.navigate('BookingList', { mode: 'month', month: selectedMonthData?.month,type:true })}>
                  <UserGroupIcon size={20} color={COLORS.primary} />
                  <Text
                    style={{
                      fontSize: SIZES.h7,
                      fontFamily: FONTS.semiBold,
                      color: COLORS.primary,
                      marginLeft: 8,
                    }}
                  >
                    Attendance
                  </Text>
                </TouchableOpacity>

                {/* Big Total */}
                <Text style={{ textAlign: 'center', color: COLORS.black, marginBottom: 5, fontSize: SIZES.width * .035 }}>
                  Total Bookings
                </Text>
                <Text
                  style={{
                    fontSize: 38,
                    fontFamily: FONTS.bold,
                    color: COLORS.black,
                    textAlign: 'center',
                  }}
                >
                  {selectedMonthData?.totalCount || 0}
                </Text>


                {/* Sub-status boxes */}
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                  {[
                    {
                      label: 'Confirmed Booking',
                      value: selectedMonthData?.bookingStatusCounts?.conformed || 0,
                      color: '#22C55E',
                      icon: ClipboardDocumentCheckIcon,
                    },
                    {
                      label: 'Transferred Booking',
                      value: selectedMonthData?.bookingStatusCounts?.transferred || 0,
                      color: '#0EA5E9',
                      icon: ArrowPathIcon,
                    },
                    {
                      label: 'Cancelled Booking',
                      value: selectedMonthData?.bookingStatusCounts?.cancelled || 0,
                      color: '#EF4444',
                      icon: XCircleIcon,
                    },
                    {
                      label: 'On The Way Student',
                      value: selectedMonthData?.joiningStatusCounts?.ON_THE_WAY || 0,
                      color: '#F59E0B',
                      icon: CalendarDaysIcon,
                    },
                    {
                      label: 'Repeat Booking',
                      value: selectedMonthData?.repeatCount || 0,
                      color: '#6366F1',
                      icon: ArrowPathIcon,
                    },
                    {
                      label: 'Seated Student',
                      value: selectedMonthData?.joiningStatusCounts?.seated || 0,
                      color: '#22C55E',
                      icon: AcademicCapIcon,
                    },
                    {
                      label: 'Absent Student',
                      value: selectedMonthData?.absentCount || 0,
                      color: '#EF4444',
                      icon: XCircleIcon,
                    },
                    {
                      label: 'Ticket Confirmed Student',
                      value: selectedMonthData?.ticketCounts?.confirmed || 0,
                      color: '#14B8A6',
                      icon: UserGroupIcon,
                    },
                  ].map((stat, i) => (
                    <View
                      key={i}
                      style={{
                        width: '47%',
                        backgroundColor: stat.color,
                        paddingVertical: 14,
                        borderRadius: 14,
                        alignItems: 'center',
                        marginBottom: 12,
                        elevation: 4,
                      }}
                    >
                      <stat.icon size={26} color={COLORS.white} />
                      <Text
                        style={{
                          fontSize: SIZES.h4,
                          fontFamily: FONTS.bold,
                          color: COLORS.white,
                          marginTop: 6,
                        }}
                      >
                        {stat.value}
                      </Text>
                      <Text
                        style={{
                          color: COLORS.white,
                          fontFamily: FONTS.medium,
                          fontSize: 14,
                        }}
                      >
                        {stat.label}
                      </Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>

              {/* Course-wise Data */}
              <View>
                <Text
                  style={{
                    fontSize: SIZES.h4,
                    color: COLORS.white,
                    fontFamily: FONTS.bold,
                    marginBottom: 10,
                  }}
                >
                  Course-wise Bookings
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                  }}
                >
                  {Object.entries(selectedMonthData?.courseWiseCount || {}).map(([course, count], i) => (
                    <View
                      key={i}
                      style={{
                        width: '47%',
                        backgroundColor: COLORS.primary2,
                        padding: 14,
                        borderRadius: 14,
                        marginBottom: 12,
                        elevation: 3,
                      }}
                    >
                      <AcademicCapIcon size={26} color={COLORS.white} />
                      <Text
                        style={{
                          color: COLORS.white,
                          fontFamily: FONTS.bold,
                          fontSize: 18,
                          marginTop: 4,
                        }}
                      >
                        {count}
                      </Text>
                      <Text style={{ color: COLORS.white, fontFamily: FONTS.medium }}>{course}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Staff Performance */}
              <View style={{ marginTop: 20 }}>
                <Text
                  style={{
                    fontSize: SIZES.h4,
                    color: COLORS.white,
                    fontFamily: FONTS.bold,
                    marginBottom: 10,
                  }}
                >
                  Staff Performance
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                  {selectedMonthData?.receipts?.length > 0 ? (
                    Object.entries(
                      selectedMonthData.receipts.reduce((acc, r) => {
                        const name = r?.staffInfo?.name || 'Unknown';
                        acc[name] = (acc[name] || 0) + 1;
                        return acc;
                      }, {})
                    ).map(([staff, count], i) => (
                      <View
                        key={i}
                        style={{
                          width: '47%',
                          backgroundColor: COLORS.gray70,
                          padding: 14,
                          borderRadius: 14,
                          marginBottom: 12,
                        }}
                      >
                        <UserGroupIcon size={26} color={COLORS.white} />
                        <Text
                          style={{
                            color: COLORS.white,
                            fontFamily: FONTS.bold,
                            fontSize: 18,
                            marginTop: 4,
                          }}
                        >
                          {count}
                        </Text>
                        <Text style={{ color: COLORS.white, fontFamily: FONTS.medium }}>{staff}</Text>
                      </View>
                    ))
                  ) : (
                    <Text style={{ color: COLORS.gray, fontFamily: FONTS.medium }}>
                      No staff performance data available.
                    </Text>
                  )}
                </View>
              </View>
            </>
          ) : (
            <View
              style={{
                backgroundColor: COLORS.white,
                padding: 24,
                borderRadius: 18,
                alignItems: 'center',
                marginTop: 30,
              }}
            >
              <Text
                style={{
                  fontSize: SIZES.h4,
                  fontFamily: FONTS.bold,
                  color: COLORS.primary,
                }}
              >
                Bookings not available for this month
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default BookingSections;
