import { StyleSheet } from "react-native";
import { COLORS, FONTS, SIZES } from "../../constants";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.darkBackground,
  },
  innerContainer: {
    width: SIZES.width * 0.94,
    paddingTop: SIZES.height * 0.03,
    height:SIZES.height*.9,
    alignSelf: "center",
  },

  /** Staff Card */
  studentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  cardNameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  studentName: {
    fontSize: SIZES.width * 0.045,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  callButton: {
    backgroundColor: COLORS.green,
    padding: 8,
    borderRadius: 8,
  },
  cardInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  cardLabelText: {
    color: COLORS.gray30,
    fontFamily: FONTS.medium,
    fontSize: SIZES.width * 0.035,
  },
  cardValueText: {
    color: COLORS.black,
    marginLeft: 6,
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.width * 0.037,
  },

  /** Status Badge for Chat Details */
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statusText: {
    fontSize: SIZES.width * 0.028,
    fontFamily: FONTS.bold,
    color: COLORS.white,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  /** Filter Container */
  filterContainer: {
    flexDirection: "column",
    marginBottom: 15,
  },
  statsContainer: {
    backgroundColor: COLORS.primary2,
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statsText: {
    fontSize: SIZES.width * 0.032,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: COLORS.primary2,
    borderRadius: 20,
    alignSelf: "flex-end",
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  filterText: {
    fontSize: SIZES.width * 0.035,
    fontFamily: FONTS.medium,
    color: COLORS.white,
  },

  /** Modal */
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
    minHeight: SIZES.height * 0.55,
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

  /** Empty text */
  emptyText: {
    fontSize: SIZES.width * 0.045,
    fontFamily: FONTS.medium,
    color: COLORS.gray50,
    textAlign: "center",
    paddingVertical: SIZES.width * 0.08,
  },

  /** Tap to view indicator */
  tapToViewText: {
    fontSize: SIZES.width * 0.028,
    fontFamily: FONTS.medium,
    color: COLORS.primary,
    textAlign: "center",
    marginTop: 8,
    fontStyle: "italic",
  },

  /** Messages Modal */
  messagesModalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  messagesModalContent: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    width: SIZES.width * 0.9,
    maxHeight: SIZES.height * 0.8,
    minHeight: SIZES.height * 0.65,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
  messagesModalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray10,
  },
  messagesModalTitle: {
    fontSize: SIZES.width * 0.045,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
    flex: 1,
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.gray10,
    justifyContent: "center",
    alignItems: "center",
  },
  closeButtonText: {
    fontSize: SIZES.width * 0.04,
    fontFamily: FONTS.bold,
    color: COLORS.gray70,
  },
  chatInfoContainer: {
    backgroundColor: COLORS.gray5,
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  chatInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  chatInfoLabel: {
    fontSize: SIZES.width * 0.032,
    fontFamily: FONTS.medium,
    color: COLORS.gray70,
  },
  chatInfoValue: {
    fontSize: SIZES.width * 0.032,
    fontFamily: FONTS.semiBold,
    color: COLORS.black,
  },
  statusBadgeSmall: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  statusTextSmall: {
    fontSize: SIZES.width * 0.025,
    fontFamily: FONTS.bold,
    color: COLORS.white,
    textTransform: 'uppercase',
  },
  messagesList: {
    flex: 1,
    marginBottom: 10,
  },
  messageContainer: {
    marginBottom: 12,
    padding: 12,
    borderRadius: 10,
    borderLeftWidth: 4,
  },
  userMessage: {
    backgroundColor: COLORS.primary + "10",
    borderLeftColor: COLORS.primary,
  },
  staffMessage: {
    backgroundColor: COLORS.lightCyan,
    borderLeftColor: COLORS.green,
  },
  messageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  messageType: {
    fontSize: SIZES.width * 0.035,
    fontFamily: FONTS.bold,
  },
  messageTime: {
    fontSize: SIZES.width * 0.028,
    fontFamily: FONTS.regular,
    color: COLORS.gray50,
  },
  messageDate: {
    fontSize: SIZES.width * 0.026,
    fontFamily: FONTS.regular,
    color: COLORS.gray40,
  },
  noMessagesText: {
    fontSize: SIZES.width * 0.035,
    fontFamily: FONTS.medium,
    color: COLORS.gray50,
    textAlign: "center",
    paddingVertical: 20,
  },
});