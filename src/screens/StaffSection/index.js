import { View, Text, SafeAreaView, FlatList, Linking, TouchableOpacity, Modal, Button, TextInput, Switch, Image } from 'react-native'
import React, { useState } from 'react'
import { styles } from './styles'
import { COLORS, images, SIZES } from '../../constants'
import LoadingIndicator from '../../components/Loading'
import { useGetAllChatStaffQuery } from '../../redux/Slices/DashBoardSlice'
import { ClipboardDocumentCheckIcon, ClockIcon, PhoneIcon, UserIcon } from 'react-native-heroicons/outline'
import DateTimePicker from '@react-native-community/datetimepicker'
import ButtonMain from '../../components/ButtonMain'
import { http2 } from '../../services/rtkApi'

const StaffSection = ({ navigation }) => {

  const [startDate, setStartDate] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [endDate, setEndDate] = useState(new Date());
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [minReplyTime, setminReplyTime] = useState('');
  const [maxReplyTime, setmaxReplyTime] = useState('');
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  const [summary, setSummary] = useState(true); // Default to true
  const [messagesModalVisible, setMessagesModalVisible] = useState(false);
  const [selectedChat, setSelectedChat] = useState(null);

  const [filterParams, setFilterParams] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    minReplyTime: null,
    maxReplyTime: null,
    staffSummary: true
  });

  const { data: StaffData, isLoading, isFetching } = useGetAllChatStaffQuery(filterParams);


  const applyFilters = () => {
    const params = {
      staffSummary: summary
    };

    // Always include dates
    params.startDate = startDate.toISOString().split('T')[0];
    params.endDate = endDate.toISOString().split('T')[0];

    if (minReplyTime && minReplyTime.trim() !== '') {
      params.minReplyTime = parseInt(minReplyTime);
    }
    if (maxReplyTime && maxReplyTime.trim() !== '') {
      params.maxReplyTime = parseInt(maxReplyTime);
    }

    setFilterParams(params);
    setIsModalVisible(false);
  };

  const hasActiveFilters = () => {
    const defaultStartDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0];
    const defaultEndDate = new Date().toISOString().split('T')[0];

    return (
      filterParams.startDate !== defaultStartDate ||
      filterParams.endDate !== defaultEndDate ||
      filterParams.minReplyTime !== null ||
      filterParams.maxReplyTime !== null ||
      filterParams.staffSummary !== true
    );
  };

  const clearFilters = () => {
    const defaultStartDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const defaultEndDate = new Date();

    setFilterParams({
      startDate: defaultStartDate.toISOString().split('T')[0],
      endDate: defaultEndDate.toISOString().split('T')[0],
      minReplyTime: null,
      maxReplyTime: null,
      staffSummary: true
    });

    // Reset local state
    setminReplyTime('');
    setmaxReplyTime('');
    setStartDate(defaultStartDate);
    setEndDate(defaultEndDate);
    setSummary(true);
    setIsModalVisible(false);
  };

  const renderStaffSummaryItem = ({ item }) => (
    <TouchableOpacity style={styles.studentCard} activeOpacity={.8} onPress={() => navigation.navigate("StaffChatDeatils", { item: item })}>
      {/* Top Row */}
      <View style={styles.cardTopRow}>
        <View style={styles.cardNameRow}>
          <UserIcon size={20} color={COLORS.primary} style={{ marginRight: 6 }} />
          <Text style={styles.studentName}>{item.name}</Text>
        </View>
        {item?.mobile && (
          <TouchableOpacity
            onPress={() => Linking.openURL(`tel:${item.mobile}`)}
            style={styles.callButton}
          >
            <PhoneIcon size={22} color={COLORS.primary} />
          </TouchableOpacity>
        )}
      </View>

      {/* Mobile */}
      <View style={styles.cardInfoRow}>
        <PhoneIcon size={18} color="#444" style={{ marginRight: 6 }} />
        <Text style={styles.cardLabelText}>Mobile No:</Text>
        <Text style={styles.cardValueText}>{item.mobile}</Text>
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

  const renderChatDetailsItem = ({ item }) => (
    <TouchableOpacity style={styles.studentCard} activeOpacity={.8} onPress={() => {
      setSelectedChat(item);
      setMessagesModalVisible(true);
    }}>
      {/* Chat ID and Status */}
      <View style={styles.cardTopRow}>
        <View style={styles.cardNameRow}>
          <UserIcon size={20} color={COLORS.primary} style={{ marginRight: 6 }} />
          <Text style={styles.studentName}>{item?.staff?.name}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: item.status === 'On_going' ? COLORS.orange : COLORS.green }]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      {/* Last Message */}
      <View style={styles.cardInfoRow}>
        <Text style={styles.cardLabelText}>Last Message:</Text>
        <Text style={[styles.cardValueText, { flex: 1, marginLeft: 8 }]} numberOfLines={2}>
          {item.lastMessage}
        </Text>
      </View>

      {/* Average Reply Time */}
      <View style={styles.cardInfoRow}>
        <ClockIcon size={18} color="#444" style={{ marginRight: 6 }} />
        <Text style={styles.cardLabelText}>Avg Reply Time:</Text>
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

      {/* Messages Count */}
      <View style={styles.cardInfoRow}>
        <Text style={styles.cardLabelText}>Messages Count:</Text>
        <Text style={styles.cardValueText}>{item.messages?.length || 0}</Text>
      </View>

      {/* Created At */}
      <View style={styles.cardInfoRow}>
        <Text style={styles.cardLabelText}>Created:</Text>
        <Text style={styles.cardValueText}>
          {new Date(item.createdAt).toLocaleDateString()} {new Date(item.createdAt).toLocaleTimeString()}
        </Text>
      </View>

      {/* Tap to view messages indicator */}
      <Text style={styles.tapToViewText}>Tap to view messages</Text>
    </TouchableOpacity>
  );

  const renderItem = filterParams.staffSummary ? renderStaffSummaryItem : renderChatDetailsItem;

  const getData = () => {
    if (!StaffData) return [];
    if (filterParams.staffSummary) {
      return StaffData?.staffs || [];
    } else {
      return StaffData?.chats || [];
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {
        isLoading || isFetching ?
          <LoadingIndicator />
          :
          <View style={styles.innerContainer}>
            <View style={styles.filterContainer}>
              {StaffData?.overallAvgReplyTime && (
                <View style={styles.statsContainer}>
                  <Text style={styles.statsText}>
                    Overall Avg Reply Time: {StaffData.overallAvgReplyTime}
                  </Text>
                  <Text style={styles.statsText}>
                    Total: {StaffData.totalCount}
                  </Text>
                </View>
              )}

              {/* Show active filter indicator */}
              {hasActiveFilters() ? (
                <TouchableOpacity
                  style={styles.filterButton}
                  onPress={clearFilters}
                >
                  <Text style={styles.filterText}>Clear Filter</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.filterButton}
                  onPress={() => setIsModalVisible(true)}
                >
                  <Text style={styles.filterText}>Filters</Text>
                </TouchableOpacity>
              )}
            </View>

            <FlatList
              data={getData()}
              keyExtractor={(item) => filterParams.staffSummary ? item?.staffId : item?._id}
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
                  {filterParams.staffSummary ? "Staff not found.." : "Chats not found.."}
                </Text>
              }
            />

            <Modal
              animationType="slide"
              transparent={true}
              visible={isModalVisible}
              onRequestClose={() => setIsModalVisible(false)}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  <Text style={styles.modalTitle}>Advanced Filters</Text>

                  {/* Staff Summary Toggle */}
                  <View style={styles.filterRow}>
                    <Text style={styles.filterLabel}>Chat History Disable:</Text>
                    <Switch
                      value={summary}
                      onValueChange={(value) => setSummary(value)}
                      trackColor={{ false: "#767577", true: "#81b0ff" }}
                      thumbColor={summary ? "#f5dd4b" : "#f4f3f4"}
                    />
                  </View>

                  <View style={styles.filterRow}>
                    <Text style={styles.filterLabel}>Minimum Reply Time (min):</Text>
                    <TextInput
                      style={styles.dropdown}
                      placeholder='Enter minimum time'
                      placeholderTextColor={COLORS.gray30}
                      value={minReplyTime}
                      keyboardType='number-pad'
                      onChangeText={(text) => setminReplyTime(text)}
                    />
                  </View>

                  <View style={styles.filterRow}>
                    <Text style={styles.filterLabel}>Maximum Reply Time (min):</Text>
                    <TextInput
                      style={styles.dropdown}
                      placeholder='Enter maximum time'
                      placeholderTextColor={COLORS.gray30}
                      value={maxReplyTime}
                      keyboardType='number-pad'
                      onChangeText={(text) => setmaxReplyTime(text)}
                    />
                  </View>

                  <View style={styles.filterRow}>
                    <Text style={styles.filterLabel}>Start Date:</Text>
                    <TouchableOpacity
                      style={styles.dateButton}
                      onPress={() => setShowStartPicker(true)}
                    >
                      <Text style={styles.dateText}>{startDate?.toLocaleDateString()}</Text>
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
                      <Text style={styles.dateText}>{endDate?.toLocaleDateString()}</Text>
                    </TouchableOpacity>
                    {showEndPicker && (
                      <DateTimePicker
                        value={endDate}
                        mode="date"
                        display="default"
                        onChange={(event, selectedDate) => {
                          setShowEndPicker(false);
                          if (selectedDate) setEndDate(selectedDate);
                        }}
                      />
                    )}
                  </View>

                  <View style={styles.modalButtons}>
                    <ButtonMain
                      title="Cancel"
                      onPress={() => setIsModalVisible(false)}
                      color={COLORS.gray80}
                      btnstyle={{ width: SIZES.width * .2 }}
                    />
                    <ButtonMain
                      title="Apply"
                      onPress={applyFilters}
                      color={COLORS.primary2}
                      btnstyle={{ width: SIZES.width * .2 }}
                    />
                  </View>
                </View>
              </View>
            </Modal>

            {/* Messages Modal */}
            <Modal
              animationType="slide"
              transparent={true}
              visible={messagesModalVisible}
              onRequestClose={() => setMessagesModalVisible(false)}
            >
              <View style={styles.messagesModalContainer}>
                <View style={styles.messagesModalContent}>
                  {/* Modal Header */}
                  <View style={styles.messagesModalHeader}>
                    <Text style={styles.messagesModalTitle}>
                      Chat Messages of {selectedChat?.staff?.name}
                    </Text>
                    <TouchableOpacity
                      style={styles.closeButton}
                      onPress={() => setMessagesModalVisible(false)}
                    >
                      <Text style={styles.closeButtonText}>✕</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Chat Info */}
                  <View style={styles.chatInfoContainer}>
                    <View style={styles.chatInfoRow}>
                      <Text style={styles.chatInfoLabel}>Status:</Text>
                      <View style={[styles.statusBadgeSmall, {
                        backgroundColor: selectedChat?.status === 'On_going' ? COLORS.green : COLORS.gray30
                      }]}>
                        <Text style={styles.statusTextSmall}>{selectedChat?.status}</Text>
                      </View>
                    </View>
                    <View style={styles.chatInfoRow}>
                      <Text style={styles.chatInfoLabel}>Avg Reply Time:</Text>
                      <Text style={styles.chatInfoValue}>{selectedChat?.avgReplyTime}</Text>
                    </View>
                    <View style={styles.chatInfoRow}>
                      <Text style={styles.chatInfoLabel}>Total Messages:</Text>
                      <Text style={styles.chatInfoValue}>{selectedChat?.messages?.length || 0}</Text>
                    </View>
                  </View>

                  {/* Messages List */}
                  <FlatList
                    data={selectedChat?.messages || []}
                    keyExtractor={(item) => item._id}
                    style={styles.messagesList}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    renderItem={({ item }) => (
                      <View style={[
                        styles.messageContainer,
                        item.type === 'User' ? styles.userMessage : styles.staffMessage
                      ]}>
                        <View style={styles.messageHeader}>
                          <Text style={[
                            styles.messageType,
                            { color: item.type === 'User' ? COLORS.primary : COLORS.red }
                          ]}>
                            {item.type}
                          </Text>
                          <Text style={styles.messageDate}>
                            {new Date(item.createdAt).toLocaleDateString()}
                          </Text>
                          <Text style={styles.messageTime}>
                            {new Date(item.createdAt).toLocaleTimeString()}
                          </Text>
                        </View>
                        {item?.file ?
                          <Image source={item?.file ? {uri:http2+item?.file} : images?.Hardware} resizeMode='contain' width='300' height='300' />
                          :
                          <Text style={styles.chatInfoValue}>
                            {item?.message}
                          </Text>
                        }

                      </View>
                    )}
                    ListEmptyComponent={
                      <Text style={styles.noMessagesText}>No messages found</Text>
                    }
                  />

                  {/* Close Button */}
                  <ButtonMain
                    title="Close"
                    onPress={() => setMessagesModalVisible(false)}
                    color={COLORS.primary2}
                    btnstyle={{ marginTop: 15 }}
                  />
                </View>
              </View>
            </Modal>
          </View>
      }
    </SafeAreaView>
  )
}

export default StaffSection