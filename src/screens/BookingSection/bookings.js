import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList, Linking, TextInput, Image } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { styles } from './styles';
import { useGetAllBookingQuery } from '../../redux/Slices/DashBoardSlice';
import { formatMonth, formattedDate3 } from '../../utils/date';
import { COLORS, SIZES, FONTS } from '../../constants';
import LoadingIndicator from '../../components/Loading';
import {
  PhoneIcon,
  IdentificationIcon,
  UserIcon,
  ClipboardDocumentCheckIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  GlobeAltIcon,
  MapPinIcon,
  CurrencyRupeeIcon,
  BanknotesIcon,
  CheckCircleIcon,
  ExclamationCircleIcon
} from 'react-native-heroicons/outline';
import { SafeAreaView } from 'react-native-safe-area-context';
import { http2 } from '../../services/rtkApi';

const BookingList = () => {
  const route = useRoute();
  const { mode, month } = route.params || {};
  const { data: bookingsResponse, isLoading, isError, error } = useGetAllBookingQuery(route?.params?.type ? {attendance:true}:'');

  const allBookings = bookingsResponse?.data?.flatMap(m => m.receipts || []) || [];

  const [searchQuery, setSearchQuery] = useState('');



  // Filter by mode
  const filteredByMode = useMemo(() => {
    if (mode === 'month' && month) {
      const monthData = bookingsResponse?.data?.find(m => m.month === month);
     if(route?.params?.type) {return monthData?.students || []} else {return monthData?.receipts || [];}
    }
    return allBookings;
  }, [mode, month, bookingsResponse]);


  const bookingsData = filteredByMode.map(receipt => ({
    id: receipt?._id,
    staffId: receipt?.staffInfo?.name || 'Unknown Staff',
    studentName: receipt?.studentName || '',
    registrationNumber: receipt?.registrationNumber?.toString() || '',
    bookingStatus: receipt?.bookingStatus === 'conformed' ? 'confirmed' : receipt?.bookingStatus || '',
    mobile: receipt?.mobile || '',
    courseName: receipt?.courseName || '',
    country: receipt?.country || '',
    state: receipt?.state || '',
    city: receipt?.city || '',
    dateOfBatchJoining: receipt?.dateOfBatchJoining || '',
    totalFee: parseFloat(receipt?.totalAmount || 0),
    paidAmount: parseFloat(receipt?.totalAmountPaidByUser || 0),
    dueAmount: parseFloat(receipt?.dueAmount || 0),
    managerException: receipt?.managerException,
    profileImage:receipt?.profileImage,
    attendanceFirst7Days: receipt?.attendanceFirst7Days || []
  }));

  const filteredBookings = useMemo(() => {
    if (!searchQuery.trim()) return bookingsData;
    const q = searchQuery.toLowerCase();
    return bookingsData.filter(item =>
      item.studentName.toLowerCase().includes(q) ||
      item.registrationNumber.toLowerCase().includes(q) ||
      item.mobile.toLowerCase().includes(q)
    );
  }, [searchQuery, bookingsData]);

  // Calculate totals
  const totalFee = bookingsData.reduce((sum, b) => sum + (b.totalFee || 0), 0);
  const totalPaid = bookingsData.reduce((sum, b) => sum + (b.paidAmount || 0), 0);
  const totalDue = bookingsData.reduce((sum, b) => sum + (b.dueAmount || 0), 0);

  const headerTitle =
    mode === 'month' && month
      ? `Bookings of ${formatMonth(month)}`
      : 'All Bookings (Till Now)';

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {error?.data?.message || 'Failed to load bookings'}</Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderItem = ({ item }) => (
    <View style={styles.studentCard}>
      {item.managerException && (
        <View style={{
          backgroundColor: '#6366F1',
          paddingVertical: 4,
          paddingHorizontal: 8,
          borderRadius: 12,
          alignSelf: 'flex-start',
          marginBottom: 8,
        }}>
          <Text style={{
            color: COLORS.white,
            fontSize: 9,
            fontWeight: '600',
            letterSpacing: 0.5,
          }}>MANAGER EXCEPTION</Text>
        </View>
      )}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View style={{ flex: 1 }}>
          <View style={styles.cardTopRow}>
            <View style={styles.cardNameRow}>
              <UserIcon size={16} color={COLORS.primary} style={{ marginRight: 4 }} />
              <Text style={styles.studentName}>{item.studentName}</Text>
            </View>
            {item?.mobile && (
              <TouchableOpacity onPress={() => Linking.openURL(`tel:${item.mobile}`)} style={styles.callButton}>
                <PhoneIcon size={18} color={COLORS.primary} />
              </TouchableOpacity>
            )}
          </View>

          {/* Basic Info Section */}
          <View style={{
            backgroundColor: 'rgba(241, 245, 249, 0.5)',
            borderRadius: 8,
            padding: 6,
            marginBottom: 8,
          }}>
            <View style={styles.cardInfoRow}>
              <IdentificationIcon size={14} color="#6366F1" style={{ marginRight: 4 }} />
              <Text style={styles.cardLabelText}>Joining:</Text>
              <Text style={styles.cardValueText}>{formattedDate3(item.dateOfBatchJoining)}</Text>
            </View>
            <View style={styles.cardInfoRow}>
              <IdentificationIcon size={14} color="#6366F1" style={{ marginRight: 4 }} />
              <Text style={styles.cardLabelText}>Reg No:</Text>
              <Text style={styles.cardValueText}>{item.registrationNumber}</Text>
            </View>
            <View style={styles.cardInfoRow}>
              <PhoneIcon size={14} color="#6366F1" style={{ marginRight: 4 }} />
              <Text style={styles.cardLabelText}>Mobile:</Text>
              <Text style={styles.cardValueText}>{item.mobile}</Text>
            </View>
          </View>

          {/* Course & Status Section */}
          <View style={{
            marginBottom: 8,
          }}>
            <View style={styles.cardInfoRow}>
              <ClipboardDocumentCheckIcon size={14} color={item.bookingStatus === 'confirmed' ? '#10B981' : '#94A3B8'} style={{ marginRight: 4 }} />
              <Text style={styles.cardLabelText}>Status:</Text>
              <View style={{
                backgroundColor: item.bookingStatus === 'confirmed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(148, 163, 184, 0.1)',
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 6,
              }}>
                <Text style={[
                  styles.cardValueText,
                  {
                    color: item.bookingStatus === 'confirmed' ? '#10B981' : '#64748B',
                    fontWeight: '600',
                    textTransform: 'capitalize',
                  }
                ]}>
                  {item.bookingStatus}
                </Text>
              </View>
            </View>
            <View style={styles.cardInfoRow}>
              <BriefcaseIcon size={14} color="#8B5CF6" style={{ marginRight: 4 }} />
              <Text style={styles.cardLabelText}>Staff:</Text>
              <Text style={styles.cardValueText}>{item.staffId}</Text>
            </View>
            <View style={styles.cardInfoRow}>
              <AcademicCapIcon size={14} color="#F59E0B" style={{ marginRight: 4 }} />
              <Text style={styles.cardLabelText}>Course:</Text>
              <Text style={styles.cardValueText}>{item.courseName}</Text>
            </View>

               {/* Location Section */}
          <View style={styles.cardInfoRow}>
            <GlobeAltIcon size={14} color="#EC4899" style={{ marginRight: 4 }} />
            <Text style={styles.cardLabelText}>Country:</Text>
            <Text style={styles.cardValueText}>{item.country}</Text>
          </View>
          <View style={styles.cardInfoRow}>
            <MapPinIcon size={14} color="#EC4899" style={{ marginRight: 4 }} />
            <Text style={styles.cardLabelText}>Location:</Text>
            <Text style={[styles.cardValueText, { flex: 1, flexWrap: 'wrap' }]}>
              {item.city}, {item.state}
            </Text>
          </View>
          </View>
          {/* Payment Section */}
          <View style={{
            backgroundColor: 'rgba(99, 102, 241, 0.05)',
            borderRadius: 8,
            padding: 6,
            marginBottom: 8,
            borderWidth: 1,
            borderColor: 'rgba(99, 102, 241, 0.1)',
          }}>
            <View style={styles.cardInfoRow}>
              <BanknotesIcon size={14} color="#6366F1" style={{ marginRight: 4 }} />
              <Text style={[styles.cardLabelText, { color: '#6366F1', fontWeight: '600' }]}>Total:</Text>
              <Text style={[styles.cardValueText, { color: '#6366F1', fontSize: SIZES.width * 0.028, fontWeight: '700' }]}>₹{item.totalFee.toLocaleString()}</Text>
            </View>
            <View style={styles.cardInfoRow}>
              <CheckCircleIcon size={14} color="#10B981" style={{ marginRight: 4 }} />
              <Text style={[styles.cardLabelText, { color: '#10B981' }]}>Paid:</Text>
              <Text style={[styles.cardValueText, { color: '#10B981', fontWeight: '600' }]}>₹{item.paidAmount.toLocaleString()}</Text>
            </View>
            <View style={styles.cardInfoRow}>
              <ExclamationCircleIcon size={14} color="#EF4444" style={{ marginRight: 4 }} />
              <Text style={[styles.cardLabelText, { color: '#EF4444' }]}>Due:</Text>
              <Text style={[styles.cardValueText, { color: '#EF4444', fontWeight: '600' }]}>₹{item.dueAmount.toLocaleString()}</Text>
            </View>
          </View>

       
        </View>

        {item.profileImage && (
          <View style={{
            marginLeft: 10,
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingTop: 3,
          }}>
            <View style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.08,
              shadowRadius: 3,
              elevation: 2,
            }}>
              <Image
                source={{ uri: http2+item.profileImage }}
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 12,
                  borderWidth: 2,
                  borderColor: '#E0E7FF',
                }}
                resizeMode="cover"
              />
            </View>
          </View>
        )}
      </View>

    </View>
  );

  return (
    <SafeAreaView style={[styles.container]} edges={false}>
      {isLoading ? (
        <LoadingIndicator />
      ) : (
        <>
          {/* 🔍 Search Box */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: COLORS.gray,
              borderRadius: 10,
              marginHorizontal: 12,
              paddingHorizontal: 10,
              backgroundColor: COLORS.white,
              elevation: 2,
              marginTop: 10,
            }}
          >
            <UserIcon size={20} color={COLORS.primary} style={{ marginRight: 8 }} />
            <TextInput
              placeholder="Search by student name, reg. no, or mobile..."
              placeholderTextColor="#888"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={{
                flex: 1,
                color: COLORS.black,
                fontSize: 14,
              }}
            />
          </View>

          <ScrollView style={styles.innerContainer} showsVerticalScrollIndicator={false}>
            {/* Header Title */}
            <Text
              style={{
                color: COLORS.gray10,
                fontSize: SIZES.width * 0.05,
                fontFamily: FONTS.bold,
                textAlign: 'center',
                marginBottom: 10,
                marginTop: 10,
              }}
            >
              {headerTitle}
            </Text>

            {/* 🧾 Conditional Rendering */}
            {route?.params?.type ? (
              // 🔹 Only Student + Status View with Attendance
              <FlatList
                data={filteredBookings || []}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <View
                    style={{
                      backgroundColor: COLORS.white,
                      borderRadius: 10,
                      padding: 14,
                      marginVertical: 6,
                      marginHorizontal: 10,
                      elevation: 2,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: item.attendanceFirst7Days?.length > 0 ? 10 : 0,
                      }}
                    >
                      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                        <UserIcon size={16} color={COLORS.primary} style={{ marginRight: 4 }} />
                        <Text
                          style={{
                            fontSize: 15,
                            fontFamily: FONTS.bold,
                            color: COLORS.black,
                          }}
                        >
                          {item.studentName}
                        </Text>
                      </View>
                      <Text
                        style={{
                          color: item.bookingStatus === 'confirmed' ? COLORS.green : COLORS.red,
                          fontFamily: FONTS.medium,
                          fontSize: 14,
                          textTransform: 'capitalize',
                        }}
                      >
                        {item.bookingStatus}
                      </Text>
                    </View>

                    {/* Attendance Section */}
                    {item.attendanceFirst7Days && item.attendanceFirst7Days.length > 0 && (
                      <View style={{
                        borderTopWidth: 1,
                        borderTopColor: '#E5E7EB',
                        paddingTop: 10,
                      }}>
                        <Text style={{
                          fontSize: 13,
                          fontFamily: FONTS.semiBold,
                          color: COLORS.gray10,
                          marginBottom: 8,
                        }}>
                          Attendance Record:
                        </Text>
                        {item.attendanceFirst7Days.map((attendance, index) => (
                          <View
                            key={attendance._id || index}
                            style={{
                              backgroundColor: attendance.status === 'PRESENT' ? '#F0FDF4' : '#FEF2F2',
                              borderLeftWidth: 3,
                              borderLeftColor: attendance.status === 'PRESENT' ? '#10B981' : '#EF4444',
                              paddingLeft: 10,
                              paddingVertical: 8,
                              paddingRight: 10,
                              borderRadius: 6,
                              marginBottom: 6,
                            }}
                          >
                            <View style={{
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                            }}>
                              <View style={{ flex: 1 }}>
                                <Text style={{
                                  fontSize: 12,
                                  fontFamily: FONTS.medium,
                                  color: '#6B7280',
                                }}>
                                  {new Date(attendance.date).toLocaleDateString('en-IN', {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric',
                                  })}
                                </Text>
                                {attendance.reason && (
                                  <Text style={{
                                    fontSize: 11,
                                    fontFamily: FONTS.regular,
                                    color: '#9CA3AF',
                                    marginTop: 2,
                                    fontStyle: 'italic',
                                  }}>
                                    Reason: {attendance.reason}
                                  </Text>
                                )}
                              </View>
                              <View style={{
                                backgroundColor: attendance.status === 'PRESENT' ? '#10B981' : '#EF4444',
                                paddingHorizontal: 8,
                                paddingVertical: 3,
                                borderRadius: 12,
                              }}>
                                <Text style={{
                                  fontSize: 11,
                                  fontFamily: FONTS.semiBold,
                                  color: COLORS.white,
                                }}>
                                  {attendance.status}
                                </Text>
                              </View>
                            </View>
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                )}
                ListEmptyComponent={
                  <Text
                    style={{
                      color: COLORS.red,
                      fontSize: SIZES.width * 0.04,
                      textAlign: 'center',
                      marginTop: 20,
                    }}
                  >
                    No students found.
                  </Text>
                }
                contentContainerStyle={{ paddingBottom: 40 }}
              />
            ) : (
              // 🔸 Full Detailed View (existing content)
              <>
                {/* ✅ Summary Boxes */}
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    marginBottom: 20,
                    paddingHorizontal: 10,
                  }}
                >
                  {[
                    { label: 'Total Fee Collection', value: totalFee, color: COLORS.primary2 },
                    { label: 'Total Paid Amount', value: totalPaid, color: '#22C55E' },
                    { label: 'Total Due Amount', value: totalDue, color: '#EF4444' },
                  ].map((item, i) => (
                    <View
                      key={i}
                      style={{
                        width: '31%',
                        backgroundColor: item.color,
                        borderRadius: 12,
                        paddingVertical: 14,
                        alignItems: 'center',
                        elevation: 4,
                      }}
                    >
                      <CurrencyRupeeIcon size={24} color={COLORS.white} />
                      <Text
                        style={{
                          color: COLORS.white,
                          fontSize: SIZES.width*.04,
                          fontFamily: FONTS.bold,
                          marginTop: 4,
                        }}
                      >
                        ₹{item.value.toLocaleString()}
                      </Text>
                      <Text
                        style={{
                          color: COLORS.white,
                          fontSize: SIZES.width*.03,
                          textAlign: 'center',
                          fontFamily: FONTS.medium,
                        }}
                      >
                        {item.label}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* Booking List */}
                <FlatList
                  data={filteredBookings || []}
                  keyExtractor={(item) => item.id}
                  renderItem={renderItem}
                  contentContainerStyle={{ paddingHorizontal: 10, paddingBottom: 40 }}
                  ListEmptyComponent={
                    <Text
                      style={{
                        color: COLORS.red,
                        fontSize: SIZES.width * 0.04,
                        textAlign: 'center',
                        marginTop: 20,
                      }}
                    >
                      No bookings found.
                    </Text>
                  }
                />
              </>
            )}
          </ScrollView>
        </>
      )}
    </SafeAreaView>
  );

};

export default BookingList;
