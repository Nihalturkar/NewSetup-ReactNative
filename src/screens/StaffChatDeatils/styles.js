import { StyleSheet } from "react-native";
import { COLORS, FONTS, SIZES } from "../../constants";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.darkBackground
    },
    innerContainer: {
        width: SIZES.width * .94,
        alignSelf: 'center'
    },
     headerTitle: {
        fontSize: SIZES.width * 0.05,
        fontWeight: 'bold',
        color: COLORS.primary,
        textAlign: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        backgroundColor: COLORS.white,
        marginBottom: 10,
    },
    studentCard: {
        backgroundColor: '#FAFAFA',
        borderRadius: 10,
        padding: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#E8ECEF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    cardRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 5,
        borderBottomWidth: 0.5,
        borderBottomColor: '#E0E0E0',
    },
    cardLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4B5EAA',
        flex: 1,
    },
    cardValue: {
        fontSize: SIZES.width * .033,
        color: COLORS.black,
        textAlign: 'right',
    },
    cardTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
      },
      cardNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      studentName: {
        fontSize: SIZES.width * 0.038,
        fontFamily: FONTS.bold,
        color: COLORS.primary,
      },
      callButton: {
        backgroundColor: COLORS.green,
        padding: 5,
        borderRadius: 5,
      },
      cardInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
      },
      cardLabelText: {
        color: '#444',
        fontFamily:FONTS.bold,
        fontSize:SIZES.width*.033
      },
      cardValueText: {
        color: '#555',
        marginLeft: 4,
        fontFamily:FONTS.semiBold,
        fontSize:SIZES.width*.035
      },
})