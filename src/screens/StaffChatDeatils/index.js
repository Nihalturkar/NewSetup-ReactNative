import { View, Text, SafeAreaView, FlatList, Linking, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { styles } from './styles'
import { COLORS, SIZES } from '../../constants'
import LoadingIndicator from '../../components/Loading'
import { ClipboardDocumentCheckIcon, ClockIcon, MusicalNoteIcon, PhoneIcon, UserIcon } from 'react-native-heroicons/outline'
import { useGetAllChatByStaffIdQuery } from '../../redux/Slices/DashBoardSlice'
import { CalculatorIcon } from 'react-native-heroicons/solid'

const StaffChatDetails = ({ navigation, route }) => {
  
    const { data: StaffData, isLoading, isError } = useGetAllChatByStaffIdQuery(route?.params?.item?.staffId);
    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.studentCard} activeOpacity={1}>
            {/* Top Row */}
            <View style={styles.cardTopRow}>
                <View style={styles.cardNameRow}>
                    <CalculatorIcon size={20} color={COLORS.primary} style={{ marginRight: 6 }} />
                    <Text style={styles.studentName}>{item.month}</Text>
                </View>

            </View>
            {/* Status */}
            <View style={styles.cardInfoRow}>
                <ClockIcon size={18} color="#444" style={{ marginRight: 6 }} />
                <Text style={styles.cardLabelText}>Average Time:</Text>
                <Text
                    style={[
                        styles.cardValueText,
                        {
                            color: COLORS.green10,
                            fontWeight: '800',
                            backgroundColor: COLORS.gray10,
                            padding: 5,
                            borderRadius: 10
                        },
                    ]}
                >
                    {item.avgReplyTime}
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            {
                isLoading ?
                    <LoadingIndicator />
                    :
                    <View style={styles.innerContainer}>
                        <Text style={styles.headerTitle}>{route?.params?.item?.name} Chat Avg. Time</Text>
                        <View style={{height:SIZES.height*.95}}>
                        <FlatList
                            data={StaffData?.months || []}
                            keyExtractor={(item) => item?.month}
                            renderItem={renderItem}
                            contentContainerStyle={{ padding: 15 }}
                            ListEmptyComponent={
                                <Text
                                    style={{
                                        color: COLORS.red,
                                        fontSize: SIZES.width * 0.04,
                                        textAlign: 'center',
                                        marginTop: 20,
                                    }}
                                >
                                    DATA not found..
                                </Text>
                            }
                        />
                        </View>
                    </View>
            }
        </SafeAreaView>
    )
}

export default StaffChatDetails