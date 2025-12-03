import { StyleSheet } from 'react-native';
import { COLORS, SIZES, FONTS } from '../../../constants';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.primary,
    },
    innerContainer: {
        width: SIZES.width * 0.94,
        alignSelf: 'center',
        paddingVertical: SIZES.height * 0.015,
    },
    header: {
        backgroundColor: COLORS.blue,
        borderRadius: 16,
        paddingVertical: SIZES.height * 0.025,
        paddingHorizontal: SIZES.width * 0.045,
        marginBottom: SIZES.height * 0.02,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
        borderColor: COLORS.green,

    },

    courseTitle: {
        fontSize: SIZES.width * 0.055,
        fontFamily: FONTS.bold,
        color: COLORS.white,
        marginBottom: SIZES.height * 0.01,
    },

    headerMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: SIZES.height * 0.002,
    },

    detailText: {
        color: COLORS.gray10,
        fontFamily: FONTS.semiBold,
        fontSize: SIZES.width * 0.033,
        marginLeft: 10,
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: SIZES.height * 0.004,
    },
    userItem: {
        backgroundColor: COLORS.white,
        padding: SIZES.width * 0.045,
        marginVertical: SIZES.height * 0.007,
        borderRadius: 10,
        width: SIZES.width * 0.9,

        // iOS Shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,

        // Android Shadow
        elevation: 3,
        borderWidth: 0.5,
        borderColor: COLORS.green,
        alignSelf: 'center'
    },
    userText: {
        color: COLORS.gray90,
        fontFamily: FONTS.semiBold,

        fontSize: SIZES.width * 0.035,
        marginLeft: 10,
    },
    courseList: {
        paddingBottom: SIZES.height * 0.06,
    },
});
