import { View, Text, ActivityIndicator } from 'react-native'
import React from 'react'
import { COLORS } from '../constants';

const LoadingIndicator = ({customstyle}) => {
    return (
        <View style={[{ flex: 1, alignItems: 'center', justifyContent: 'center' },customstyle]}>
            <ActivityIndicator size="large" color={COLORS.white} />
        </View>
    )
}

export default LoadingIndicator;