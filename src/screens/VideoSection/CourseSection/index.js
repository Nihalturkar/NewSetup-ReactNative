import React from 'react';
import {
    View,
    Text,
    FlatList,
    SafeAreaView,
    TouchableOpacity,
} from 'react-native';
import * as Icons from 'react-native-heroicons/solid';
import { styles } from './styles';
import { formattedDate3, getDaysLeft } from '../../../utils/date';
import { SIZES } from '../../../constants';

const getTotalDays = (start, end) => {
    if (!start || !end) return 0;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
};

const CourseSection = ({ navigation, route }) => {
    const userCourse = route?.params?.item;

    const renderCourseItem = ({ item }) => (
        <TouchableOpacity
            style={styles.userItem}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('CourseContent', { item,user:userCourse?.name })}
        >
            <View style={styles.row}>
                <Icons.BookOpenIcon color="#6366F1" size={20} />
                <Text style={styles.userText}>Course Name: {item?.courseName}</Text>
            </View>

            <View style={styles.row}>
                <Icons.PlayIcon color="#6366F1" size={20} />
                <Text style={styles.userText}>Total Videos Watched: {item?.totalVideos}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.innerContainer}>
                <View style={styles.header}>
                    <Text style={styles.courseTitle}>{userCourse?.name}</Text>

                    <View style={styles.headerMeta}>
                        <Icons.CalendarIcon color="#10B981" size={20} />
                        <Text style={styles.detailText}>
                            Course Name: {userCourse?.plan?.title}
                        </Text>
                    </View>
                    <View style={styles.headerMeta}>
                        <Icons.CalendarIcon color="#10B981" size={20} />
                        <Text style={styles.detailText}>
                            Course Expiry Date: {formattedDate3(userCourse?.plan?.end_date)}
                        </Text>
                    </View>
                    <View style={styles.headerMeta}>
                        <Icons.CalendarIcon color="#10B981" size={20} />
                        <Text style={styles.detailText}>
                            Total Days: {getTotalDays(userCourse?.plan?.start_date, userCourse?.plan?.end_date)}
                        </Text>
                    </View>

                    <View style={styles.headerMeta}>
                        <Icons.ClockIcon color="#F59E0B" size={20} />
                        <Text style={styles.detailText}>
                            Remaining Days: {getDaysLeft(userCourse?.plan?.end_date)}
                        </Text>
                    </View>
                </View>


               <View style={{height:SIZES.height*.75}}>
                 <FlatList
                    data={userCourse?.videoCourses}
                    renderItem={renderCourseItem}
                    keyExtractor={(item, index) => `${item?.id || index}`}
                    contentContainerStyle={styles.courseList}
                    showsVerticalScrollIndicator={false}
                />
               </View>
            </View>
        </SafeAreaView>
    );
};

export default CourseSection;
