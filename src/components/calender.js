import React, { useState } from 'react';
import { Modal, View, Text, Button, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { COLORS } from '../constants'; // your color file

const CalendarModal = ({ calendarModalVisible, setCalendarModalVisible, selectedUser }) => {
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);

  const markedDates = selectedUser?.activeDays?.reduce((acc, date) => {
    acc[date] = {
      selected: true,
      marked: true,
      selectedColor: 'green'
    };
    return acc;
  }, {}) || {};

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={calendarModalVisible}
      onRequestClose={() => setCalendarModalVisible(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{selectedUser?.name}'s Calendar</Text>

          <Calendar
            current={currentDate}
            onDayPress={(day) => {
            }}
            onMonthChange={(month) => {
              setCurrentDate(month.dateString);
            }}
            markedDates={markedDates}
            theme={{
              selectedDayBackgroundColor: COLORS.primary,
              todayTextColor: COLORS.primary,
              arrowColor: COLORS.primary,
            }}
          />

          <View style={styles.modalButtons}>
            <Button
              title="Close"
              onPress={() => setCalendarModalVisible(false)}
              color={COLORS.gray80}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CalendarModal;

const styles = {
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 16,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color:COLORS.blue,
    textAlign: 'center',
  },
  calendarContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  calendarDayHeader: {
    width: '14.28%',
    textAlign: 'center',
    fontWeight: 'bold',
    paddingVertical: 4,
  },
  calendarDay: {
    width: '14.28%',
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 2,
    borderRadius: 4,
  },
  calendarDayText: {
    fontSize: 14,
  },
  activeDay: {
    backgroundColor: '#4CAF50',
  },
  inactiveDay: {
    backgroundColor: '#f0f0f0',
  },
  emptyCell: {
    backgroundColor: 'transparent',
  },
  modalButtons: {
    marginTop: 16,
    alignItems: 'center',
  },
  monthNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  monthTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
};
