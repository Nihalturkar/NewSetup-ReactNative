import { View, Text, SafeAreaView, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, ToastAndroid } from 'react-native'
import React, { useEffect, useState } from 'react'
import { COLORS, SIZES } from '../../../constants'
import LinearGradient from 'react-native-linear-gradient';
import { useTestAiDataMutation } from '../../../redux/Slices/aiApiSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { useGetStaffQuery } from '../../../redux/Slices/authSlice';

const TestData = ({ route }) => {
    const [topic, setTopic] = useState('');
    const [data, setData] = useState(null);
    const name = route?.params?.item
    const [staffId, setStaffId] = useState(null);
    const [staffData, setStaffData] = useState(null);
    const dispatch = useDispatch();
    const [seconds, setSeconds] = useState(0);
    const [timerInterval, setTimerInterval] = useState(null);

    const { data: getStaff, isLoading } = useGetStaffQuery(staffId, {
        skip: !staffId,
    });

    const getStaffId = async () => {
        try {
            const storedStaffId = await AsyncStorage.getItem('@USER_ID');
            if (storedStaffId) {
                setStaffId(storedStaffId);
            }
        } catch (err) {
            console.error('Failed to fetch staff ID:', err);
        }
    };

    useEffect(() => {
        return () => {
            if (timerInterval) clearInterval(timerInterval);
        };
    }, []);
    // Handle staff data and errors
    useEffect(() => {
        getStaffId();
    }, []);

    useEffect(() => {
        if (getStaff?.data) {
            setStaffData(getStaff.data);
        }
    }, [getStaff]);

    const [answerGet, { isLoading: isUpdating, isError, error }] = useTestAiDataMutation()

    const GetAnswer = async () => {
        if (topic === '') {
            return ToastAndroid.show('Please enter your question first ..', ToastAndroid.SHORT);
        }

        const data = {
            user_query: topic,
            username: staffData?.name,
            chat_history: []
        };

        try {
            setSeconds(0);
            const interval = setInterval(() => {
                setSeconds((prev) => prev + 1);
            }, 1000);
            setTimerInterval(interval);

            const res = await answerGet({ data, name }).unwrap();
            setData(res);

            clearInterval(interval); // Stop timer when data is received
            setTimerInterval(null);
        } catch (error) {
            console.error('Error getting answer:', error);
            ToastAndroid.show(error?.data?.detail || 'Something went wrong', ToastAndroid.SHORT);
            clearInterval(timerInterval);
            setTimerInterval(null);
            setSeconds(0);
        }
    };


    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.innerContainer} keyboardShouldPersistTaps='handled' >
                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Write your Question here... ?</Text>
                    <TextInput
                        style={styles.input}
                        value={topic}
                        onChangeText={(text) => setTopic(text)}
                        placeholder="Enter question.."
                        placeholderTextColor="#A0A0A0"
                        multiline
                        numberOfLines={3}
                    />
                </View>
                <TouchableOpacity style={[styles.createButton]} onPress={GetAnswer}>
                    <LinearGradient colors={['#6B48FF', '#00DDEB']} style={[styles.buttonGradient]}>
                        {isUpdating ? (
                            <ActivityIndicator size="small" color="#FFFFFF" />
                        ) : (
                            <Text style={styles.buttonText}>Get Your Answer</Text>
                        )}
                    </LinearGradient>
                </TouchableOpacity>
                {
                    isUpdating &&
                    <>
                        {/* <LottieView
                            source={require("../../assets/animations/robo.json")}
                            autoPlay
                            loop={true}
                            style={styles.lottie}
                        /> */}
                        <ActivityIndicator size={'large'} color={COLORS.primary}/>
                        <View style={{ alignItems: 'center', marginTop: 20 }}>
                            <Text style={{ color: '#AAA', fontSize: SIZES.width * .04 }}>
                                Thinking... {seconds} sec
                            </Text>
                        </View>
                    </>
                }
                {
                    data &&
                    <ScrollView style={styles.answer}>
                        <Text style={styles.answerText}>{data?.data?.response}</Text>
                    </ScrollView>
                }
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
        alignSelf: 'center',
        width: SIZES.width * .94
    },
    inputContainer: {
        margin: SIZES.height * 0.02,

    },
    label: {
        fontSize: SIZES.width * 0.04,
        fontWeight: '600',
        color: '#FFFFFF',
        marginBottom: SIZES.height * 0.01,
    },
    input: {
        borderWidth: 1,
        borderColor: '#333',
        borderRadius: 10,
        padding: SIZES.width * 0.03,
        fontSize: SIZES.width * 0.04,
        backgroundColor: '#2A2A3C',
        color: '#FFFFFF',
    },
    createButton: {
        width: SIZES.width * .85,
        alignSelf: 'center',
        borderRadius: 8,
        overflow: 'hidden',
    },
    buttonGradient: {
        paddingVertical: SIZES.height * 0.02,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: SIZES.width * 0.04,
        fontWeight: '600',
    },
    answer: {
        width: SIZES.width * .88,
        maxHeight: SIZES.height * .6,
        alignSelf: 'center',
        marginTop: SIZES.height * .05,
        borderWidth: 1,
        borderColor: '#333',
        borderRadius: 10,
        padding: SIZES.width * 0.03,

    },
    answerText: {
        color: COLORS.white,
        fontWeight: '500',
        fontSize: SIZES.width * .04,
        marginBottom: SIZES.height * .05
    },
    lottie: {
        width: 200,
        height: 200,
        alignSelf: 'center'
    },
    timing: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        color: COLORS.gray70,
        fontSize: SIZES.width * .028
    }
})

export default TestData