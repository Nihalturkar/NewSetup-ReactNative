import { StyleSheet } from "react-native";
import { COLORS, FONTS, SIZES } from "../../constants";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.primary
    },
    innerContainer: {
        alignSelf: 'center',
        width: SIZES.width * .94
    },
    searchContainer: {
        marginBottom: SIZES.width * 0.01,
    },
    searchBox: {
        height: SIZES.height * 0.06,
        width: '100%',
        backgroundColor: COLORS.primary2,
        borderRadius: 10,
        paddingHorizontal: SIZES.width * 0.04,
        borderColor: COLORS.gray30,
        borderWidth: 1,
        color: COLORS.white,
        fontFamily: FONTS.regular,
        fontSize: SIZES.width * 0.04,
        marginVertical: SIZES.width * 0.008,
    },
    searchFieldSelector: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SIZES.width * 0.02,
        marginVertical: SIZES.width * 0.01,
    },
    searchFieldButton: {
        paddingVertical: SIZES.width * 0.02,
        paddingHorizontal: SIZES.width * 0.03,
        backgroundColor: COLORS.gray80,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedSearchFieldButton: {
        backgroundColor: COLORS.primary2,
        borderWidth: 1,
        borderColor: COLORS.lightblue,
    },
    searchFieldText: {
        fontSize: SIZES.width * 0.035,
        fontFamily: FONTS.medium,
        color: COLORS.white,
    },
    selectedSearchFieldText: {
        color: COLORS.lightblue,
    },
    userItem: {
        backgroundColor: COLORS.white,
        padding: SIZES.width * 0.045,
        marginVertical: SIZES.height * 0.007,
        borderRadius: 14,
        width: SIZES.width * 0.92,

        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 5,

        // Shadow for Android
        elevation: 3,

        borderWidth: 0.5,
        borderColor: COLORS.gray20,
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: SIZES.height * 0.003,
    },

    userText: {
        color: COLORS.gray90,
        fontFamily: FONTS.semiBold,
        fontSize: SIZES.width * 0.035,
        marginLeft: 10,
        lineHeight: SIZES.height * 0.025,
    },


})