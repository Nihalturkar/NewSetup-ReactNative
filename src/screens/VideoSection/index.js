import { View, Text, SafeAreaView, TouchableOpacity, TextInput, FlatList } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { styles } from './styles';
import { COLORS, FONTS, SIZES } from '../../constants';
import { useGetPlanAndVideoSummaryForSearchQuery, useGetPlanAndVideoSummaryQuery } from '../../redux/Slices/DashBoardSlice';
import UserCount from '../../components/userCount';
import { formattedDate3, getDaysLeft } from '../../utils/date';
import LoadingIndicator from '../../components/Loading';
import * as Icons from 'react-native-heroicons/solid';

const VideoSection = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const [searchField, setSearchField] = useState('name');
  const [filter, setFilter] = useState('expiring_in_10_days');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const debounceRef = useRef(null);

  const { data: videoData, isLoading, error, isFetching } = useGetPlanAndVideoSummaryQuery(filter, { skip: !filter });

  const {
    data: searchResult,
    isLoading: loadingSearch,
  } = useGetPlanAndVideoSummaryForSearchQuery(
    { type: searchField, search: debouncedSearch },
    { skip: !debouncedSearch }
  );

  const searchVideoData = debouncedSearch
    ? searchResult?.data?.[0]?.data || []
    : videoData?.data || [];

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 500);
    return () => clearTimeout(debounceRef.current);
  }, [search]);

  const searchData = [
    { label: 'Name', value: 'name' },
    { label: 'Mobile', value: 'mobile' },
    { label: 'Email', value: 'email' },
  ];

  const getSearchPlaceholder = () => {
    switch (searchField) {
      case 'mobile':
        return 'Search Mobile';
      case 'email':
        return 'Search email';
      default:
        return 'Search Student Name';
    }
  };

  const selectedBucketData = videoData?.data?.find((item) => item.bucket === filter)?.data || [];


  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: COLORS.red, textAlign: 'center' }}>Error: {error.message}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        {/* Search Section */}
        <View style={styles.searchContainer}>
          <View style={styles.searchFieldSelector}>
            {searchData.map((field) => (
              <TouchableOpacity
                key={field.value}
                style={[
                  styles.searchFieldButton,
                  searchField === field.value && styles.selectedSearchFieldButton,
                ]}
                onPress={() => {
                  setSearchField(field.value);
                  setSearch('');
                }}
              >
                <Text
                  style={[
                    styles.searchFieldText,
                    searchField === field.value && styles.selectedSearchFieldText,
                  ]}
                >
                  {field.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput
            style={styles.searchBox}
            placeholder={getSearchPlaceholder()}
            placeholderTextColor={COLORS.gray10}
            value={search}
            onChangeText={(text) => setSearch(text)}
            fontFamily={FONTS.regular}
          />
        </View>

        {isFetching || loadingSearch ?
          <LoadingIndicator customstyle={{ marginTop: SIZES.height * .2 }} />
          :
          search?.length > 1 ?
            <View style={{ height: SIZES.height * .66 }}>
              <FlatList
                data={searchResult?.data?.[0]?.data}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.userItem} activeOpacity={0.85} onPress={() => navigation.navigate("CourseSection", { item: item })}>
                    <View style={styles.row}>
                      <Icons.UserIcon color={COLORS.primary2} size={20} />
                      <Text style={styles.userText}>Name: {item?.name}</Text>
                    </View>

                    <View style={styles.row}>
                      <Icons.BookOpenIcon color={COLORS.primary2} size={20} />
                      <Text style={styles.userText}>Course: {item?.plan?.title}</Text>
                    </View>

                    <View style={styles.row}>
                      <Icons.CalendarIcon color={COLORS.primary2} size={20} />
                      <Text style={styles.userText}>
                        Duration: {formattedDate3(item?.plan?.start_date)} to {formattedDate3(item?.plan?.end_date)}
                      </Text>
                    </View>
                    <View style={styles.row}>
                      <Icons.ClockIcon color={COLORS.primary2} size={20} />
                      <Text style={styles.userText}>
                        Days Left: {getDaysLeft(item?.plan?.end_date)} days remaining
                      </Text>
                    </View>

                    <View style={styles.row}>
                      <Icons.PlayIcon color={COLORS.primary2} size={20} />
                      <Text style={styles.userText}>Total Videos Watched: {item?.totalVideoCount}</Text>
                    </View>
                  </TouchableOpacity>
                )}
                keyExtractor={(item, index) => `${item?.id || index}`}
                contentContainerStyle={{
                  alignSelf: 'center',
                }}
                showsVerticalScrollIndicator={false}
              />
            </View>
            :
            <>
              <FlatList
                data={videoData?.data}
                renderItem={({ item }) => (
                  <UserCount
                    title={item.bucket.replace(/_/g, ' ').toUpperCase()}
                    count={item.count || 0}
                    customTitle={{ color: filter === item?.bucket ? COLORS.green : COLORS.gray20, fontFamily: filter === item.bucket ? FONTS.bold : FONTS.regular }}
                    onPress={() => setFilter(item?.bucket)}
                  />
                )}
                horizontal
                contentContainerStyle={{ alignSelf: 'center', marginVertical: SIZES.height * 0.015 }}
                showsHorizontalScrollIndicator={false}
              />
              <View style={{ height: SIZES.height * .6 }}>
                <FlatList
                  data={selectedBucketData}
                  renderItem={({ item }) => (
                    <TouchableOpacity style={styles.userItem} activeOpacity={0.85} onPress={() => navigation.navigate("CourseSection", { item: item })}>
                      <View style={styles.row}>
                        <Icons.UserIcon color={COLORS.primary2} size={20} />
                        <Text style={styles.userText}>Name: {item?.name}</Text>
                      </View>

                      <View style={styles.row}>
                        <Icons.BookOpenIcon color={COLORS.primary2} size={20} />
                        <Text style={styles.userText}>Course: {item?.plan?.title}</Text>
                      </View>

                      <View style={styles.row}>
                        <Icons.CalendarIcon color={COLORS.primary2} size={20} />
                        <Text style={styles.userText}>
                          Duration: {formattedDate3(item?.plan?.start_date)} to {formattedDate3(item?.plan?.end_date)}
                        </Text>
                      </View>
                      <View style={styles.row}>
                        <Icons.ClockIcon color={COLORS.primary2} size={20} />
                        <Text style={styles.userText}>
                          Days Left: {getDaysLeft(item?.plan?.end_date)} days remaining
                        </Text>
                      </View>

                      <View style={styles.row}>
                        <Icons.PlayIcon color={COLORS.primary2} size={20} />
                        <Text style={styles.userText}>Total Videos Watched: {item?.totalVideoCount}</Text>
                      </View>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item, index) => `${item?.id || index}`}
                  contentContainerStyle={{
                    alignSelf: 'center',
                  }}
                  showsVerticalScrollIndicator={false}
                />
              </View>

            </>
        }
      </View>
    </SafeAreaView>
  );
};

export default VideoSection;