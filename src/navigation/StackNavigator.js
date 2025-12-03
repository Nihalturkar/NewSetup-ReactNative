import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import BottomTabs from './BottomTabNavigator'
import UserSection from '../screens/UserSection'
import ChatSection from '../screens/ChatSection'
import StaffSection from '../screens/StaffSection'
import AiSection from '../screens/AISection'
import VideoSection from '../screens/VideoSection'
import BookingSections from '../screens/BookingSection'
import FileSection from '../screens/FileSection'
import Users from '../screens/UserSection/users'
import AiData from '../screens/AISection/Ai Chat/AiData'
import AiHome from '../screens/AISection/Ai Chat/AiHome'
import AiQuestionAnswer from '../screens/AISection/Ai Chat/AiQuestion&Answer'
import AiSubcategory from '../screens/AISection/Ai Chat/AiSubcategory'
import TestData from '../screens/AISection/Ai Chat/TestData'
import FullForm from '../screens/FullForm/FullForm'
import BookingList from '../screens/BookingSection/bookings'
import UserCalendarDashboard from '../screens/UserSection/UserCalendarDashboard'
import CourseSection from '../screens/VideoSection/CourseSection'
import CourseContent from '../screens/VideoSection/CourseContentSection'
import GrCategory from '../screens/GrSection/GrCategory'
import { COLORS, SIZES } from '../constants'
import GrBrands from '../screens/GrSection/GrBrands'
import { useLazyGetAllGrModelsQuery } from '../redux/Slices/grApiSlice'
import Grmodels from '../screens/GrSection/Grmodels'
import GrModelcategory from '../screens/GrSection/GrModelCategory'
import FindUsers from '../screens/UserSection/FindUsers'
import GrValue from '../screens/GrSection/GrValue'
import StaffChatDeatils from '../screens/StaffChatDeatils'
import { backgroundColor } from '../utils/colorTheme'

const Stack = createNativeStackNavigator()

const StackNavigator = () => {
    return (
        <Stack.Navigator initialRouteName='BottomTabs' screenOptions={{
            header: () => (
                <View style={{ height: 40,backgroundColor:COLORS.darkBackground }}>
                </View>
            ),
        }}>
            <Stack.Screen name="BottomTab" component={BottomTabs} />
            <Stack.Screen name="UserSection" component={UserSection} />
            <Stack.Screen name="ChatSection" component={ChatSection} />
            <Stack.Screen name="StaffSection" component={StaffSection} />
            <Stack.Screen name="AiSection" component={AiSection} />
            <Stack.Screen name="VideoSection" component={VideoSection} />
            <Stack.Screen name="BookingSection" component={BookingSections} />
            <Stack.Screen name="FileSection" component={FileSection} />
            <Stack.Screen name="UserDashboard" component={Users} />
            <Stack.Screen name="FindUsers" component={FindUsers} />
            {/* AI SCREENS */}
            <Stack.Screen name="AiData" component={AiData} />
            <Stack.Screen name="AiHome" component={AiHome} />
            <Stack.Screen name="AiQuestionAnswer" component={AiQuestionAnswer} />
            <Stack.Screen name="AiSubcategory" component={AiSubcategory} />
            <Stack.Screen name="TestData" component={TestData} />
            {/* FULL FORM */}
            <Stack.Screen name="FullForm" component={FullForm} />
            <Stack.Screen name="BookingList" component={BookingList} />
            <Stack.Screen name="UserCalendarDashboard" component={UserCalendarDashboard} />
            <Stack.Screen name="CourseSection" component={CourseSection} />
            <Stack.Screen name="CourseContent" component={CourseContent} />

            {/* Gr Section */}
            <Stack.Screen name="GrCategory" component={GrCategory} />
            <Stack.Screen name="GrBrands" component={GrBrands} />
            <Stack.Screen name="GrModels" component={Grmodels} />
            <Stack.Screen name="GrModelcategory" component={GrModelcategory} />
            <Stack.Screen name="GrValue" component={GrValue} />
            <Stack.Screen name="StaffChatDeatils" component={StaffChatDeatils} />
        </Stack.Navigator>
    )
}

export default StackNavigator;