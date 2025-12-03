import { View, Text, SafeAreaView, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native'
import React, { useState } from 'react'
import Icon from "react-native-vector-icons/FontAwesome";
import { COLORS, data, images, SIZES } from '../../../constants'


const aiCategoryData = [
   {
      id: 1,
      name: 'sim_sdcard',
   },
   {
      id: 2,
      name: 'network',
   },
   {
      id: 3,
      name: 'backlight',
   },
   {
      id: 4,
      name: 'graphics',
   },
   {
      id: 5,
      name: 'audio',
   },
   {
      id: 6,
      name: 'dead',
   },
   {
      id: 7,
      name: 'charging',
   },
   {
      id: 8,
      name: 'bluetooth_wifi',
   },
   {
      id: 9,
      name: 'camera',
   },
   {
      id: 10,
      name: 'touch_fingerprint',
   },
   {
      id: 11,
      name: 'others',
   },
]
const aiCategoryData2 = [
   {
      id: 1,
      name: 'usb_flashing',
   },
   {
      id: 2,
      name: 'reprogramming_changing',
   },
   {
      id: 3,
      name: 'ufs_reprogramming_changing',
   },
   {
      id: 4,
      name: 'software_unlock',
   },
   
]

const AiSubcategory = ({navigation,route}) => {
  
    const [loading,setLoading] = useState(false)

    const cat = route?.params?.support

    navigation.setOptions({
        headerTitle:`${route?.params?.support}`
    })

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.innerContainer}>
                    <View style={{ width: SIZES.width * 0.94}}>
                        <FlatList
                            data={cat == 'Hardware' ? aiCategoryData : aiCategoryData2}
                            keyExtractor={(index) => index?.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.hardware}
                                    activeOpacity={1}
                                    onPress={() => navigation.navigate("AiData", {name: item?.name,support:route?.params?.support})}
                                >
                                    {/* <Image source={item?.icon || { uri: http2 + item?.icon }} style={styles.hardwareImg} /> */}
                                    <View style={styles.barGroup}>
                                        <Text style={styles.title}>{item?.name}</Text>
                                        {/* <Icon name="chevron-right" color={COLORS.red} size={17} /> */}
                                    </View>
                                </TouchableOpacity>
                            )}
                            contentContainerStyle={styles.section}
                            showsVerticalScrollIndicator={false}
                            numColumns={2}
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
        width:SIZES.width*0.42,
        height:SIZES.width*0.25,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        elevation:5,
        borderRadius:18,
        gap:SIZES.width*.02,
        margin:SIZES.height*.01,
        padding:SIZES.width*.01
        
    },
    hardwareImg:{
        width:SIZES.width*0.6,
        height:SIZES.width*0.6,
        borderRadius: 10,
        backgroundColor: COLORS.white,
        marginLeft: SIZES.width*.01,
        alignSelf: 'center',
    },
    title: {
        fontSize: SIZES.width*.045,
        fontWeight: 'bold',
        color:COLORS.red,
        textAlign:'center',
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

export default AiSubcategory