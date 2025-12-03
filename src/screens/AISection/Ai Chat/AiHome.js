import { View, Text, SafeAreaView, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native'
import React, { useState } from 'react'
import Icon from "react-native-vector-icons/FontAwesome";
import { COLORS, images, SIZES } from '../../../constants'
import { http2 } from '../../../services/rtkApi';

const data = [
    {
        id:1,
        icon:images.Hardware,
        name:'Hardware'
    },
    {
        id:2,
        icon:images.Software,
        name:'Software'
    },

]

const AiHome = ({navigation}) => {
  
    const [loading,setLoading] = useState(false)

    navigation.setOptions({
        headerTitle:'SELECT CATEGORY',
        
    })

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.innerContainer}>
                    <View style={{ width: SIZES.width * 0.94}}>
                        <FlatList
                            data={data}
                            keyExtractor={(index) => index?.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.hardware}
                                    activeOpacity={1}
                                    onPress={() => navigation.navigate("AiSubcategory", { item: item?._id, support: item?.name })}
                                >
                                    <Image source={item?.icon || { uri: http2 + item?.icon }} style={styles.hardwareImg} resizeMode='fill' />
                                    <View style={styles.barGroup}>
                                        <Text style={styles.title}>{item?.name}</Text>
                                        <Icon name="chevron-right" color={COLORS.red} size={17} />
                                    </View>
                                </TouchableOpacity>
                            )}
                            contentContainerStyle={styles.section}
                            showsVerticalScrollIndicator={false}
                            ListEmptyComponent={() =>
                                !loading && (
                                    <View style={{ paddingVertical: 50 }}>
                                        <Text style={[styles.sectionTitle, { color: COLORS.gray30 }]}>No category found</Text>
                                    </View>
                                )
                            }
                        />
                </View>
            </View>
        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.primary
    },
    innerContainer: {
        width: SIZES.width * .94,
        alignSelf: 'center'
    },
      hardware:{
        width:SIZES.width*0.8,
        // height:SIZES.width*0.55,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignSelf: 'center',
        elevation:5,
        borderRadius:18,
        gap:SIZES.width*.02,
        margin:SIZES.height*.05,
        padding:SIZES.width*.03
        
    },
    hardwareImg:{
        width:SIZES.width*0.6,
        height:SIZES.width*0.5,
        borderRadius: 10,
        backgroundColor: COLORS.white,
        marginLeft: SIZES.width*.01,
        alignSelf: 'center',
    },
    title: {
        fontSize: SIZES.width*.05,
        fontWeight: 'bold',
        color:COLORS.red
      },
      barGroup: {
        flexDirection: 'row',
        alignItems:'center',
        justifyContent:'space-between',
        paddingHorizontal:SIZES.width*.04
      },
      barContainer: {
        alignItems: 'center',
        // marginHorizontal: 10,
      },
      label: {
        marginTop: 5,
        textAlign: 'center',
        fontSize: 12,
        fontWeight: 'bold',
      },
})

export default AiHome