import { View, Text, SafeAreaView, FlatList, TouchableOpacity, Modal, Button, ActivityIndicator, RefreshControl, TextInput } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { useLazyGetAllUserCalenderQuery } from '../../../redux/Slices/DashBoardSlice';
import { styles } from './styles';
import { COLORS, SIZES, FONTS } from '../../../constants';
import LoadingIndicator from '../../../components/Loading';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Dropdown } from 'react-native-element-dropdown';
import UserList from '../../../components/userList';
import CalendarModal from '../../../components/calender';
import ButtonMain from '../../../components/ButtonMain';

const UserCalendarDashboard = () => {
    const [filter, setFilter] = useState('month');
    const [totalData, setTotalData] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalpage] = useState('')
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [requiredActiveDays, setRequiredActiveDays] = useState(1);
    const [exact, setExact] = useState(true);
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());
    const [showStartPicker, setShowStartPicker] = useState(false);
    const [showEndPicker, setShowEndPicker] = useState(false);
    const [attendanceShow, setAttendance] = useState(true);
    const [totalUsers, setTotalUsers] = useState('')
    const [UserData, { isLoading, error, isFetching }] = useLazyGetAllUserCalenderQuery();
    const [calendarModalVisible, setCalendarModalVisible] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const fetchData = (additionalParams = {}) => {
        const formattedParams = additionalParams;
        if (filter === 'manually') {
            if (additionalParams.startDate) {
                formattedParams.startDate = new Date(additionalParams.startDate).toISOString().split("T")[0];
            }

            if (additionalParams.endDate) {
                formattedParams.endDate = new Date(additionalParams.endDate).toISOString().split("T")[0];
            }
        }

        const paramsToSend = {
            filter,
            page,
            attendanceShow,
            exact,
            ...formattedParams,
        };
        UserData(paramsToSend)
            .unwrap()
            .then((res) => {
                const newData = res?.data || [];

                setTotalData((prevData) =>
                    page === 1 ? newData : [...prevData, ...newData]
                );
                setTotalUsers(res?.totalUsers)
                setTotalpage(res?.totalPages)
            })
            .catch((err) => {
                console.error("Fetch error:", err);
            });
    };



    useEffect(() => {
        setPage(1);
        fetchData();
    }, []);


    const loadMore = () => {
        if (totalData?.length > 0) {
            setPage(prevPage => prevPage + 1);
            fetchData({ requiredActiveDays: requiredActiveDays || undefined, exact, startDate, endDate, attendanceShow });
        }
    };
    const applyFilters = () => {
        setPage(1);
        fetchData({
            requiredActiveDays: requiredActiveDays || undefined,
            exact,
            startDate,
            endDate,
            attendanceShow,
        });
        setIsModalVisible(false);
    };

    const renderUserItem = ({ item }) => (
        <TouchableOpacity style={styles.userCard} activeOpacity={.9} onPress={() => {
            setSelectedUser(item);
            setCalendarModalVisible(true);
        }}>
            <View style={styles.cardRow}>
                <Text style={styles.cardLabel}>Name:</Text>
                <Text style={styles.cardValue}>{item.name}</Text>
            </View>
            <View style={styles.cardRow}>
                <Text style={styles.cardLabel}>Mobile:</Text>
                <Text style={styles.cardValue}>{item.mobile}</Text>
            </View>
            <View style={styles.cardRow}>
                <Text style={styles.cardLabel}>Email:</Text>
                <Text style={[styles.cardValue, { width: SIZES.width * 0.7 }]}>{item.email}</Text>
            </View>

            <View style={styles.cardRow}>
                <Text style={styles.cardLabel}>Active Days:</Text>
                <Text style={styles.cardValue}>{item?.activeDayCount}</Text>
            </View>
            <View style={styles.cardRow}>
                <Text style={styles.cardLabel}>Inactive Days:</Text>
                <Text style={styles.cardValue}>{item?.inactiveDays?.length}</Text>
            </View>

            <View style={styles.cardRow}>
                <Text style={styles.cardLabel}>Account Created:</Text>
                <Text style={styles.cardValue}>
                    {new Date(item?.createdAt).toLocaleDateString()}
                </Text>
            </View>
        </TouchableOpacity>
    );


    if (error) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>Error: {error?.data?.message || 'Failed to load users'}</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            {isFetching && page == 1 ? <LoadingIndicator />
                :
                <View style={styles.innerContainer}>
                    <Text style={styles.headerTitle}>User Calendar Dashboard</Text>
                    <View style={styles.filterContainer}>
                        <UserList title='Total Users' count={totalUsers} />
                        <TouchableOpacity
                            style={styles.filterButton}
                            onPress={() => setIsModalVisible(true)}
                        >
                            <Text style={styles.filterText}>Filters</Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={[styles.cardLabel, { alignSelf: 'center', fontSize: SIZES.width * .05 }]}>{filter} Data</Text>
                    <FlatList
                        data={totalData}
                        renderItem={renderUserItem}
                        showsVerticalScrollIndicator={false}
                        keyExtractor={(item) => item?.user_id}
                        contentContainerStyle={styles.listContainer}
                        onEndReached={loadMore}
                        onEndReachedThreshold={0.5}
                        ListFooterComponent={() => {
                            if (page < totalPage) {
                                return <ActivityIndicator size="small" color={COLORS.white} />;
                            }
                            return null;
                        }}

                    />
                </View>
            }
            <Modal
                animationType="slide"
                transparent={true}
                visible={isModalVisible}
                onRequestClose={() => setIsModalVisible(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Advanced Filters</Text>

                        <View style={styles.filterRow}>
                            <Text style={styles.filterLabel}>Required Active Days:</Text>

                            <TextInput
                                style={styles.dropdown}
                                placeholder='enter days'
                                placeholderTextColor={COLORS.gray40}
                                value={requiredActiveDays}
                                keyboardType='number-pad'
                                onChangeText={(text) => setRequiredActiveDays(text)}
                            />
            
                        </View>
                        <View style={styles.filterRow}>
                            <Text style={styles.filterLabel}>Exact Match:</Text>
                            <TouchableOpacity
                                style={styles.toggleButton}
                                onPress={() => setExact(!exact)}
                            >
                                <Text style={styles.toggleText}>{exact ? 'Yes' : 'No'}</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.filterRow}>
                            <Text style={styles.filterLabel}>Data According:</Text>
                            {/* {['year', 'month', 'week', 'today'].map((value) =>
                                renderFilterButton(value.charAt(0).toUpperCase() + value.slice(1), value)
                            )} */}

                            <Dropdown
                                style={styles.dropdown}
                                data={['today','year', 'month', 'week', 'manually'].map((value) =>
                                    ({ label: value.toString(), value: value })
                                )}
                                labelField="label"
                                valueField="value"
                                itemTextStyle={{ color: COLORS.primary }}
                                value={filter}
                                onChange={item => setFilter(item.value)}
                                placeholder="Select Type"
                                placeholderStyle={styles.placeholderStyle}
                            />

                        </View>
                        {filter == 'manually' ?
                            <>
                                <View style={styles.filterRow}>
                                    <Text style={styles.filterLabel}>Start Date:</Text>
                                    <TouchableOpacity
                                        style={styles.dateButton}
                                        onPress={() => setShowStartPicker(true)}
                                    >
                                        <Text style={styles.dateText}>{startDate.toLocaleDateString()}</Text>
                                    </TouchableOpacity>
                                    {showStartPicker && (
                                        <DateTimePicker
                                            value={startDate}
                                            mode="date"
                                            display="default"
                                            onChange={(event, selectedDate) => {
                                                setShowStartPicker(false);
                                                if (selectedDate) setStartDate(selectedDate);
                                            }}
                                        />
                                    )}
                                </View>
                                <View style={styles.filterRow}>
                                    <Text style={styles.filterLabel}>End Date:</Text>
                                    <TouchableOpacity
                                        style={styles.dateButton}
                                        onPress={() => setShowEndPicker(true)}
                                    >
                                        <Text style={styles.dateText}>{endDate.toLocaleDateString()}</Text>
                                    </TouchableOpacity>
                                    {showEndPicker ? (
                                        <DateTimePicker
                                            value={endDate}
                                            mode="date"
                                            display="default"
                                            onChange={(event, selectedDate) => {
                                                setShowEndPicker(false);
                                                if (selectedDate) setEndDate(selectedDate);
                                            }}
                                        />) : null}
                                </View>
                            </>
                            : null
                        }
                        <View style={styles.filterRow}>
                            <Text style={styles.filterLabel}>Attendance:</Text>
                            <TouchableOpacity
                                style={styles.toggleButton}
                                onPress={() => setAttendance(!attendanceShow)}
                            >
                                <Text style={styles.toggleText}>{attendanceShow ? 'Yes' : 'No'}</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.modalButtons}>
                            <ButtonMain title="Cancel" btnstyle={{width:SIZES.width*.2}} onPress={() => setIsModalVisible(false)} color={COLORS.gray80} />
                            <ButtonMain title="Apply" btnstyle={{width:SIZES.width*.2}} onPress={applyFilters} color={COLORS.primary2} />
                        </View>
                    </View>
                </View>
            </Modal>

            <CalendarModal calendarModalVisible={calendarModalVisible} selectedUser={selectedUser} setCalendarModalVisible={() => {
                setCalendarModalVisible(false)
            }} />
        </SafeAreaView>
    )
};
export default UserCalendarDashboard;