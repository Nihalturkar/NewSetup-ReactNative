import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { COLORS, SIZES } from '../constants'
import * as Icons from 'react-native-heroicons/solid';
import { http2 } from '../services/rtkApi';

const BoxComponent = ({ fullForm, shortName, onPressEdit, onPressDelete, Pimage, onpressBox, status, deleteIcon,editIcon }) => {
    return (
        <TouchableOpacity style={styles.card} activeOpacity={.9} onPress={onpressBox}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: SIZES.width * .05 }}>
                {Pimage && <Image source={{ uri: http2 + Pimage }} resizeMode='contain' style={styles.image} />}
                {fullForm && <Text style={styles.topic}>{fullForm}</Text>}
                {typeof status === 'boolean' && (
                    <View style={[!status ? styles.green : styles.red, { position: 'absolute', right: 5, top: "10%" }]} />
                )}
            </View>
            {shortName && <Text style={styles.description}>{shortName}</Text>}
                <View style={styles.actions}>
                    {editIcon && <TouchableOpacity style={styles.editBtn} onPress={onPressEdit}>
                        <Icons.PencilIcon color={COLORS.white} />
                    </TouchableOpacity>
                    }
                    {deleteIcon &&
                        <TouchableOpacity style={styles.deleteBtn} onPress={onPressDelete}>
                            <Icons.TrashIcon color={COLORS.white} />
                        </TouchableOpacity>
                    }
                </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 10,
        marginBottom: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 1, height: 2 },
        shadowRadius: 4,
    },
    searchBox: {
        width: SIZES.width * 0.9,
        height: SIZES.height * 0.06,
        backgroundColor: COLORS.primary2,
        marginVertical: SIZES.height * .01,
        alignSelf: 'center',
        borderRadius: 10,
        paddingHorizontal: SIZES.width * 0.04,
        borderColor: COLORS.gray10,
        borderWidth: 1,
    },
    image: {
        width: SIZES.width * .1,
        height: SIZES.width * .1,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: COLORS.gray1,
        elevation: 1
    },
    topic: {
        fontSize: SIZES.width * 0.045,
        fontWeight: '700',
        color: COLORS.primary2,
        marginBottom: 6,
    },
    description: {
        fontSize: SIZES.width * 0.038,
        color: COLORS.gray50,
        marginBottom: 8,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
    },
    editBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary2,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 6,
        gap: 6,
    },
    deleteBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.red,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 6,
        gap: 6,
    },
    green: {
        width: SIZES.width * .03,
        height: SIZES.width * .03,
        borderRadius: 5,
        backgroundColor: 'green',
    },
    red: {
        width: SIZES.width * .03,
        height: SIZES.width * .03,
        borderRadius: 5,
        backgroundColor: 'red',
    },
})

export default BoxComponent