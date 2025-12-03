import { StyleSheet } from "react-native";
import { COLORS, FONTS, SIZES } from "../../../constants";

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
    emptyState: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        marginTop: SIZES.height * 0.05,
        borderRadius: 10,
    },
    emptyImage: {
        width: SIZES.width * 0.8,
        height: SIZES.height * 0.3,
        borderRadius: 20,
        marginBottom: 12,
    },
    emptyText: {
        fontFamily: FONTS.medium,
        fontSize: SIZES.body4,
        color: COLORS.gray,
        textAlign: "center",
    },
    countBox: {
        flexDirection: "row",
        justifyContent: "space-around",
        padding: SIZES.height * 0.015,
        backgroundColor: COLORS.primary2,
        borderRadius: 5,
        marginBottom: SIZES.height * 0.02,
    },
    countText: {
        fontFamily: FONTS.bold,
        color: COLORS.white,
    },
    userCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        padding: SIZES.width * 0.04,
        marginBottom: 10,
        borderRadius: 10,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    userImage: {
        width: 50,
        height: 50,
        borderRadius: 30,
        marginRight: 12,
        backgroundColor: COLORS.gray10,
    },
    userName: {
        fontFamily: FONTS.medium,
        fontSize: 16,
        color: COLORS.black,
    },
    userInfo: {
        fontFamily: FONTS.regular,
        fontSize: SIZES.width * .034,
        color: COLORS.gray70,
    },
    statusBadge: {
        padding: 8,
        margin: 5,
        borderRadius: 6,
        color: COLORS.white,
        fontSize: 12,
        fontFamily: FONTS.medium,
        overflow: "hidden",
    },

    modalBg: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalBox: {
        width: SIZES.width * 0.9,
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 20,
        maxHeight: "85%",
    },
    modalClose: {
        position: "absolute",
        right: 15,
        top: 15,
        zIndex: 1,
    },
    modalUserImage: {
        width: SIZES.width * 0.3,
        height: SIZES.width * 0.3,
        borderRadius: (SIZES.width * 0.3) / 2,
        marginBottom: 10,
        backgroundColor: COLORS.gray10,
    },
    modalUserName: {
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 12,
    },
    modalRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent:'flex-start',
        marginVertical: 4,
        width:SIZES.width*.6,
    },
    modalRowText: {
        marginLeft: 8,
        fontSize: SIZES.width*.035,
        fontFamily:FONTS.semiBold,
        color: COLORS.black,
    },
    modalDetail: {
        width:SIZES.width*.58,
        fontSize: SIZES.width*.035,
        fontFamily:FONTS.semiBold,
        color: COLORS.gray40,
        marginTop: 6,
    },
})