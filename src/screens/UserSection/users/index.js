import {
  View,
  Text,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import React, { useCallback, useEffect, useState, useMemo, useRef } from 'react';
import styles from './styles';
import { COLORS, SIZES } from '../../../constants';
import UserCount from '../../../components/userCount';
import UserList from '../../../components/userList';
import { formattedDate3 } from '../../../utils/date';
import { useLazyGetuserDataQuery } from '../../../redux/Slices/DashBoardSlice';

const Users = () => {
  const [userPage, setUserPage] = useState(1);
  const [loginPage, setLoginPage] = useState(1);
  const [dashboardData, setDashboardData] = useState(null);
  const [userData, setUserData] = useState([]);
  const [loginData, setLoginData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMoreUsers, setHasMoreUsers] = useState(true);
  const [hasMoreLogins, setHasMoreLogins] = useState(true);
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [loadingMoreUsers, setLoadingMoreUsers] = useState(false);
  const [loadingMoreLogins, setLoadingMoreLogins] = useState(false);
  const retryCount = useRef(0);
  const maxRetries = 3;

  const [getUserData, { isLoading, isFetching, isError }] = useLazyGetuserDataQuery();

  const userStats = useMemo(() => [
    { title: 'Total Users', count: dashboardData?.totalUsers || 0 },
    { title: 'Ban Users', count: dashboardData?.banUsers || 0 },
    { title: 'Active Users', count: dashboardData?.ActiveUsers || 0 },
    { title: 'Verified Users', count: dashboardData?.verifiedUsers || 0 },
    { title: 'Not Verified Users', count: dashboardData?.unverifiedUsers || 0 },
    { title: 'Today Unverified Users', count: dashboardData?.todayUnverifiedUsers || 0 },
  ], [dashboardData]);

  const fetchData = useCallback(async (newUserPage = 1, newLoginPage = 1, isRefresh = false, isRetry = false) => {
    try {
      if (!isRetry && !isRefresh && !initialLoadComplete && (newUserPage > 1 || newLoginPage > 1)) {
        return;
      }

      const response = await getUserData({
        userPage: newUserPage,
        loginPage: newLoginPage
      }).unwrap();

      if (response) {
        if (newUserPage === 1 && newLoginPage === 1) {
          setDashboardData(response);
          if (!initialLoadComplete) {
            setInitialLoadComplete(true);
          }
        }

        if (response.usersByDate?.data) {
          if (isRefresh || newUserPage === 1) {
            setUserData(response.usersByDate.data);
          } else {
            setUserData(prev => {
              const existingIds = new Set(prev.map(item => item._id));
              const newData = response.usersByDate.data.filter(item => !existingIds.has(item._id));
              return [...prev, ...newData];
            });
          }
          setHasMoreUsers(newUserPage < (response.usersByDate?.totalPages || 1));
        }

        if (response.uniqueLoginsByDate?.data) {
          if (isRefresh || newLoginPage === 1) {
            setLoginData(response.uniqueLoginsByDate.data);
          } else {
            setLoginData(prev => {
              const existingIds = new Set(prev.map(item => item._id));
              const newData = response.uniqueLoginsByDate.data.filter(item => !existingIds.has(item._id));
              return [...prev, ...newData];
            });
          }
          setHasMoreLogins(newLoginPage < (response.uniqueLoginsByDate?.totalPages || 1));
        }

        setUserPage(newUserPage);
        setLoginPage(newLoginPage);
        retryCount.current = 0;
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
      if (!isRetry && retryCount.current < maxRetries && newUserPage === 1 && newLoginPage === 1) {
        retryCount.current++;
        setTimeout(() => {
          fetchData(newUserPage, newLoginPage, isRefresh, true);
        }, 1000 * retryCount.current);
      } else if (newUserPage === 1 && newLoginPage === 1) {
        Alert.alert('Error', 'Unable to load data. Please check your connection and try again.');
      }
    } finally {
      if (newUserPage > 1) {
        setLoadingMoreUsers(false);
      }
      if (newLoginPage > 1) {
        setLoadingMoreLogins(false);
      }
    }
  }, [getUserData, initialLoadComplete]);

  useEffect(() => {
    const initializeData = async () => {
      await fetchData(1, 1);
    };
    initializeData();
  }, []);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    setUserPage(1);
    setLoginPage(1);
    await fetchData(1, 1, true);
    setRefreshing(false);
  }, [fetchData]);

  const handleLoadMoreUsers = useCallback(() => {
    if (!loadingMoreUsers && hasMoreUsers && initialLoadComplete && !isFetching) {
      setLoadingMoreUsers(true);
      fetchData(userPage + 1, loginPage);
    }
  }, [loadingMoreUsers, hasMoreUsers, userPage, loginPage, fetchData, initialLoadComplete, isFetching]);

  const handleLoadMoreLogins = useCallback(() => {
    if (!loadingMoreLogins && hasMoreLogins && initialLoadComplete && !isFetching) {
      setLoadingMoreLogins(true);
      fetchData(userPage, loginPage + 1);
    }
  }, [loadingMoreLogins, hasMoreLogins, userPage, loginPage, fetchData, initialLoadComplete, isFetching]);

  const renderUserStat = useCallback(({ item }) => (
    <View style={styles.itemWrapper}>
      <UserCount title={item.title} count={item.count} />
    </View>
  ), []);

  const renderUserListItem = useCallback(({ item }) => (
    <UserList
      title={formattedDate3(item._id)}
      count={item.count}
    />
  ), []);

  const renderLoginListItem = useCallback(({ item }) => (
    <UserList
      title={formattedDate3(item._id)}
      count={item.uniqueUserCount}
    />
  ), []);

  const renderAppVersionItem = useCallback(({ item }) => (
    <UserList title={item._id || 'Unknown'} count={item.count} />
  ), []);

  const LoadingFooter = useCallback(({ show }) =>
    show ? (
      <ActivityIndicator
        color={COLORS.primary2}
        size={30}
        style={{ marginVertical: SIZES.height * 0.012 }}
      />
    ) : null
    , []);

  const shouldShowInitialLoader = !initialLoadComplete && (isLoading || (!dashboardData && userPage === 1 && loginPage === 1));

  return (
    <SafeAreaView style={styles.container}>
      {
         shouldShowInitialLoader ?
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <ActivityIndicator size="large" color={COLORS.white} />
          </View>
          :
          <View style={styles.innerContainer}>
            <FlatList
              data={userStats}
              numColumns={3}
              keyExtractor={(item) => item.title}
              renderItem={renderUserStat}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={handleRefresh}
                  colors={[COLORS.primary]}
                  tintColor={COLORS.primary}
                />
              }
              showsVerticalScrollIndicator={false}
              removeClippedSubviews={true}
              initialNumToRender={6}
              maxToRenderPerBatch={6}
              updateCellsBatchingPeriod={50}
              windowSize={5}
            />

            {/* Main Content */}
            <View
              style={{
                flexDirection: 'row',
                gap: SIZES.width * 0.022,
                height: SIZES.height * 0.75,
              }}
            >
              {/* Daily Active Users */}
              <View style={styles.cardWrapper}>
                <Text style={styles.sectionHeading}>Daily Active Users</Text>
                <FlatList
                  data={loginData}
                  keyExtractor={(item, index) => `login-${item._id}-${index}`}
                  renderItem={renderLoginListItem}
                  onEndReached={handleLoadMoreLogins}
                  onEndReachedThreshold={0.3}
                  ListFooterComponent={<LoadingFooter show={loadingMoreLogins} />}
                  ListEmptyComponent={
                    !isLoading && !isFetching && initialLoadComplete ? (
                      <Text style={styles.emptyText}>No data available</Text>
                    ) : null
                  }
                  showsVerticalScrollIndicator={false}
                  removeClippedSubviews={true}
                  initialNumToRender={10}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={50}
                  windowSize={10}
                  onMomentumScrollBegin={() => {}}
                />
              </View>

              {/* App Versions */}
              <View style={styles.cardWrapper}>
                <Text style={styles.sectionHeading}>App Versions</Text>
                <FlatList
                  data={dashboardData?.appVersionSummary?.data || []}
                  keyExtractor={(item, index) => `version-${item._id || 'unknown'}-${index}`}
                  renderItem={renderAppVersionItem}
                  ListEmptyComponent={
                    !isLoading && initialLoadComplete ? (
                      <Text style={styles.emptyText}>No versions available</Text>
                    ) : null
                  }
                  showsVerticalScrollIndicator={false}
                  removeClippedSubviews={true}
                  initialNumToRender={10}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={50}
                  windowSize={10}
                />
              </View>

              {/* Total New Users */}
              <View style={styles.cardWrapper}>
                <Text style={styles.sectionHeading}>Total New Users</Text>
                <FlatList
                  data={userData}
                  keyExtractor={(item, index) => `user-${item._id}-${index}`}
                  renderItem={renderUserListItem}
                  onEndReached={handleLoadMoreUsers}
                  onEndReachedThreshold={0.3}
                  ListFooterComponent={<LoadingFooter show={loadingMoreUsers} />}
                  ListEmptyComponent={
                    !isLoading && !isFetching && initialLoadComplete ? (
                      <Text style={styles.emptyText}>No data available</Text>
                    ) : null
                  }
                  showsVerticalScrollIndicator={false}
                  removeClippedSubviews={true}
                  initialNumToRender={10}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={50}
                  windowSize={10}
                  onMomentumScrollBegin={() => {}}
                />
              </View>
            </View>
          </View>
      }
    </SafeAreaView>
  );
};

export default Users;