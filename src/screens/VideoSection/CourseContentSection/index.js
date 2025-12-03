import React from 'react';
import {
    View,
    Text,
    FlatList,
    SafeAreaView,
    TouchableOpacity,
    Image,
} from 'react-native';
import * as Icons from 'react-native-heroicons/solid';
import { styles } from './styles';
import { formattedDate3, getDaysLeft } from '../../../utils/date';
import { images, SIZES } from '../../../constants';
import { useGetCourseContentListQuery } from '../../../redux/Slices/DashBoardSlice';
import { http2 } from '../../../services/rtkApi';
import LoadingIndicator from '../../../components/Loading';



const CourseContent = ({ navigation, route }) => {
    const userCourse = route?.params?.item;

    const { data: courseContent, isLoading, error, refetch } = useGetCourseContentListQuery({ categoryId: userCourse?.courseId, userId: userCourse?.userId }, { skip: !userCourse?.courseId })



    const renderCourseItem = ({ item }) => {
        const videoTitle = item?.videoId?.title || item?.title;
        const videoSeenMinutes = Math.floor(item?.videoSeen / 60) || 0;
        const totalDuration = Math.round(item?.duration / 1000 / 60 || item?.videoId?.duration / 1000 / 60) || 0;

        // Determine status
        let statusText = "Not Started";
        let statusColor = "#aeb2baff";

        if (item?.watched === true) {
            statusText = "Completed";
            statusColor = "#10B981"; 
        } else if (item?.videoSeen > 0) {
            statusText = "In Progress";
            statusColor = "#FACC15"; 
        }

        return (
            <TouchableOpacity
                style={[
                    styles.userItem,
                    {
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    },
                ]}
                activeOpacity={0.9}
            >
                <Image
                    source={
                        item?.videoId?.thumbnail
                            ? { uri: http2 + item.videoId.thumbnail }
                            : item?.thumbnail
                                ? { uri: http2 + item.thumbnail }
                                : images.verify
                    }
                    resizeMode="cover"
                    style={{ width: SIZES.width * 0.18, height: SIZES.width * 0.13, borderRadius: 6 }}
                />

                <View style={{ flex: 1, marginLeft: 10 }}>
                    <View style={styles.row}>
                        <Icons.BookOpenIcon color="#6366F1" size={20} />
                        <Text style={[styles.userText, { flex: 1, marginLeft: 6 }]} numberOfLines={1}>
                            {videoTitle}
                        </Text>
                    </View>

                    <View style={[styles.row, { marginTop: 4, alignItems: 'center' }]}>
                        <Icons.ClockIcon color="#6366F1" size={20} />
                        <Text style={[styles.userText, { marginLeft: 6, width: SIZES.width * .3 }]}>
                            {videoSeenMinutes}/{totalDuration} min watched
                        </Text>
                        <View
                            style={{
                                backgroundColor: statusColor,
                                paddingHorizontal: 10,
                                paddingVertical: 4,
                                borderRadius: 12,
                                marginLeft: 10,
                            }}
                        >
                            <Text style={{ color: '#000', fontWeight: '600', fontSize: 12 }}>
                                {statusText}
                            </Text>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };


    return (
        <SafeAreaView style={styles.container}>
            {
                isLoading ?
                    <LoadingIndicator />
                    :
                    <View style={styles.innerContainer}>
                        <View style={styles.header}>
                            <View style={styles.headerMeta}>
                                <Icons.UserIcon color="#ff0000ff" size={20} />
                                <Text style={styles.detailText}>
                                    {route?.params?.user}
                                </Text>
                            </View>
                            <View style={styles.headerMeta}>
                                <Icons.CalendarIcon color="#10B981" size={20} />
                                <Text style={styles.detailText}>
                                    Selected Section: {userCourse?.courseName}
                                </Text>
                            </View>
                            <View style={styles.headerMeta}>
                                <Icons.CalendarIcon color="#10B981" size={20} />
                                <Text style={styles.detailText}>
                                    Total Videos: {userCourse?.totalVideos}
                                </Text>
                            </View>

                        </View>


                        <View style={{ height: SIZES.height * .8 }}>
                            <FlatList
                                data={courseContent?.data?.courseVideo}
                                renderItem={renderCourseItem}
                                keyExtractor={(item, index) => `${item?._id || index}`}
                                contentContainerStyle={styles.courseList}
                                showsVerticalScrollIndicator={false}
                            />
                        </View>
                    </View>
            }
        </SafeAreaView>
    );
};

export default CourseContent;
