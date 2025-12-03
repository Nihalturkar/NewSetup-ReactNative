import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SIZES } from '../../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  innerContainer: {
    width: SIZES.width * 0.94,
    alignSelf: 'center',
    paddingVertical: SIZES.width * 0.03,
  },
  headerTitle: {
    fontSize: SIZES.width * 0.045,
    fontFamily: FONTS.bold,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SIZES.width * 0.04,
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SIZES.width * 0.04,
    borderRadius: 12,
  },
  filterButton: {
    padding: SIZES.width * 0.02,
    backgroundColor: COLORS.gray80,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedFilterButton: {
    backgroundColor: COLORS.primary2,
    borderWidth: 1,
    borderColor: COLORS.lightblue,
  },
  filterText: {
    fontSize: SIZES.width * 0.035,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },
  selectedFilterText: {
    color: COLORS.lightblue,
  },
  userCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: SIZES.width * 0.04,
    marginBottom: SIZES.width * 0.03,
    borderWidth: 0.5,
    borderColor: COLORS.gray40,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SIZES.width * 0.015,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.gray40,
  },
  cardLabel: {
    fontSize: SIZES.width * 0.035,
    fontFamily: FONTS.bold,
    color: COLORS.gray30,
    width: SIZES.width * 0.35,
  },
  cardValue: {
    fontSize: SIZES.width * 0.033,
    fontFamily: FONTS.semiBold,
    color: COLORS.black,
    textAlign: 'right',
    flex: 1,
  },
  listContainer: {
    paddingBottom: SIZES.height * .1,
  },
  modalContainer: {
      flex: 1,
      justifyContent: "flex-end",
      backgroundColor: "rgba(0,0,0,0.6)",
    },
    modalContent: {
      backgroundColor: COLORS.white,
      padding: SIZES.width * 0.05,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      minHeight: SIZES.height * 0.3,
      shadowColor: COLORS.black,
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 6,
    },
    modalTitle: {
      fontSize: SIZES.width * 0.05,
      fontFamily: FONTS.bold,
      color: COLORS.primary,
      textAlign: "center",
      marginBottom: SIZES.width * 0.05,
    },
    filterRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: SIZES.width * 0.04,
    },
    filterLabel: {
      fontSize: SIZES.width * 0.038,
      fontFamily: FONTS.medium,
      color: COLORS.gray70,
      width: SIZES.width * 0.35,
    },
    dropdown: {
      flex: 1,
      height: SIZES.height * 0.055,
      backgroundColor: COLORS.gray10,
      borderRadius: 10,
      paddingHorizontal: 12,
      fontFamily: FONTS.regular,
      color: COLORS.black,
    },
    dateButton: {
      flex: 1,
      height: SIZES.height * 0.055,
      backgroundColor: COLORS.gray10,
      borderRadius: 10,
      justifyContent: "center",
      paddingHorizontal: 12,
    },
    dateText: {
      fontSize: SIZES.width * 0.035,
      fontFamily: FONTS.regular,
      color: COLORS.black,
    },
    modalButtons: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: SIZES.width * 0.06,
    },
  
  placeholderStyle: {
    fontSize: SIZES.width * 0.035,
    fontFamily: FONTS.regular,
    color: COLORS.gray50,
  },
  toggleButton: {
    paddingVertical: SIZES.width * 0.015,
    paddingHorizontal: SIZES.width * 0.03,
    backgroundColor: COLORS.gray80,
    borderRadius: 10,
  },
  toggleText: {
    fontSize: SIZES.width * 0.035,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },
  dateButton: {
    paddingVertical: SIZES.width * 0.015,
    paddingHorizontal: SIZES.width * 0.03,
    backgroundColor: COLORS.gray80,
    borderRadius: 10,
  },
  dateText: {
    fontSize: SIZES.width * 0.035,
    fontFamily: FONTS.regular,
    color: COLORS.white,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SIZES.width * 0.04,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: SIZES.width * 0.045,
    fontFamily: FONTS.regular,
    color: COLORS.red,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: SIZES.width * 0.045,
    fontFamily: FONTS.regular,
    color: COLORS.gray10,
    textAlign: 'center',
    paddingVertical: SIZES.width * 0.05,
  },

  calendarButton: {
    paddingVertical: SIZES.width * 0.02,
    paddingHorizontal: SIZES.width * 0.03,
    backgroundColor: COLORS.primary2,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: SIZES.width * 0.02,
  },
  calendarButtonText: {
    fontSize: SIZES.width * 0.035,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },
  calendarContainer: {
    marginVertical: SIZES.width * 0.03,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  calendarDayHeader: {
    width: '14%',
    textAlign: 'center',
    fontSize: SIZES.width * 0.035,
    fontFamily: FONTS.bold,
    color: COLORS.white,
    marginBottom: SIZES.width * 0.01,
  },
 calendarDay: {
  width: 40,
  height: 40,
  justifyContent: 'center',
  alignItems: 'center',
  margin: 5,
  borderRadius: 20,
  backgroundColor: '#eee'
},
calendarDayText: {
  fontSize: SIZES.width*.04,
  color:COLORS.black
},
activeDay: {
  backgroundColor: 'green',
},
inactiveDay: {
  backgroundColor: '#ccc',
}

});