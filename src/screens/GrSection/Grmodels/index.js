import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Image,
  ToastAndroid,
  PermissionsAndroid,
  Alert,
  Platform,
  ActivityIndicator
} from 'react-native';
import { styles } from './styles';
import {
  usecreateGrModelsMutation,
  useUpdateGrBrandsMutation,
  useLazyGetAllGrBrandsQuery,
  useCreateGrModelMutation,
  useLazyGetAllGrModelsQuery,
  useGetAllGrCategoryQuery
} from '../../../redux/Slices/grApiSlice';
import BoxComponent from '../../../components/boxComponent';
import * as Icons from 'react-native-heroicons/solid';
import { launchImageLibrary } from 'react-native-image-picker';
import { COLORS, FONTS, SIZES } from '../../../constants';
import { http2 } from '../../../services/rtkApi';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoadingIndicator from '../../../components/Loading';
import EmptyContainer from '../../../components/EmptyContainer';
import CheckBox from '@react-native-community/checkbox';

const GrModels = ({ navigation, route }) => {
  const [createGrModels, { isLoading: isCreating }] = useCreateGrModelMutation();
  const [updateGrBrands, { isLoading: isUpdating }] = useUpdateGrBrandsMutation();



  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [getAllModels, setgetAllModels] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modelData, setmodelData] = useState({ name: '', icon: null, disable: false,categories:[] });
  const [activeTab, setActiveTab] = useState('All');
  const disableParam = activeTab === 'All' ? null : activeTab === 'Enable' ? false : true;

  const [addTo, setAddTo] = useState('AllCategory')
  const [CategoryModal, setCategoryModal] = useState(false)
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([])

  const { data: getAllCategory, isFetching, error, refetch } = useGetAllGrCategoryQuery(false);

    const handleCategorySelection = (categoryId) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId]
    )
  }


  const [FetchAllModels, { isLoading }] = useLazyGetAllGrModelsQuery();
  const debounceRef = useRef(null);
  const isFirstFetch = useRef(true);

  const fetchData = async (targetPage = page, targetSearch = search) => {
    if (targetPage === 1) {
      setHasMore(true);
    }

    try {
      const res = await FetchAllModels({
        pId: route?.params?.pId,
        disable: disableParam,
        search: targetSearch,
        page: targetPage
      }).unwrap();

      const newData = Array.isArray(res?.data) ? res?.data : Array.isArray(res?.data?.data) ? res?.data?.data : [];

      setgetAllModels(prev => (targetPage === 1 ? newData : [...prev, ...newData]));

      const totalPages = res?.page ?? res?.data?.page ?? 1;
      setHasMore(targetPage < totalPages);
    } catch (err) {
      setHasMore(false);
      if (targetPage === 1) setgetAllModels([]);
    }
  };

  useEffect(() => {
    fetchData(page, search);
  }, [page, search, activeTab]);

  const handleSearchChange = (text) => {
    setSearch(text);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setHasMore(false);
    debounceRef.current = setTimeout(() => {
      setPage(1);
    }, 500);
  };

  const loadMore = () => {
    if (hasMore && !isLoading) {
      setPage(prev => prev + 1);
    };
  }

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      setPage(1);
    } finally {
      setTimeout(() => setRefreshing(false), 700);
    }
  };

  const requestStoragePermission = async () => {
    try {
      const permissionType =
        Platform.Version >= 33
          ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
          : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;

      const granted = await PermissionsAndroid.request(permissionType, {
        title: 'Photo Library Permission',
        message: 'App needs access to your photos to select Brand images.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK'
      });
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn('Permission error:', err);
      return false;
    }
  };

  const pickImage = async () => {
    if (Platform.OS === 'android') {
      const hasPermission = await requestStoragePermission();
      if (!hasPermission) {
        Alert.alert('Permission Denied', 'Storage permission is required to access the photo library.');
        return;
      }
    }

    const options = { mediaType: 'photo', quality: 1, maxWidth: 300, maxHeight: 300 };
    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        Alert.alert('Error', `ImagePicker Error: ${response.errorMessage}`);
      } else if (response.assets && response.assets.length > 0) {
        const asset = response.assets[0];
        const image = { path: asset.uri, type: asset.type, name: asset.fileName };
        setmodelData(prev => ({ ...prev, icon: image }));
      } else {
        console.warn('Unexpected image picker response:', response);
      }
    });
  };

  // Create brand
  const handleSubmit = async () => {
    try {
      const userId = await AsyncStorage.getItem('@USER_ID');
      if (!userId) throw new Error('User ID not found.');

      if (!modelData.name.trim()) {
        Alert.alert('Missing Field', 'Please enter a Modal name.');
        return;
      }
      const sendData = {
        ...modelData,
       categories: Array.isArray(selectedCategoryIds) ? selectedCategoryIds : [],
       pBrand:route?.params?.pId,
       type: 'DIODEVALUETEST'
      }

      console.log("sending",sendData)

     const res =  await createGrModels({ adminId: userId, data: sendData }).unwrap();
     if(res?.success){
       setModalVisible(false);
       resetForm();
       ToastAndroid.show('Model created successfully', ToastAndroid.SHORT);
       setPage(1); 
       refetch()
     }
    } catch (err) {
      console.error('Submit error:', err);
      Alert.alert('Error', 'Failed to save Brand. Please try again.');
    }
  };

  const resetForm = () => {
    setmodelData({ name: '', icon: null, disable: false,categories:[] });
  };

  const handleDelete = (item, condition) => {
    const enable = condition === 'edit';
    const title = enable ? 'enable' : 'disable';
    const payload = { disable: !enable ? true : false };

    Alert.alert(title, `Are you sure you want to ${title} "${item?.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: title,
        style: 'destructive',
        onPress: async () => {
          try {
            await updateGrBrands({ BrandId: item?._id, data: payload }).unwrap();
            ToastAndroid.show(`Data ${enable ? 'enabled' : 'disabled'} successfully`, ToastAndroid.SHORT);
            setPage(1);
          } catch (err) {
            console.error('Update error:', err);
            Alert.alert('Error', 'Failed to update Brand.');
          }
        }
      }
    ]);
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: `Gr Models (${route?.params?.name})`,
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: 'bold' },
      headerRight: () => (
        <TouchableOpacity
          onPress={() => {
            setModalVisible(true);
            resetForm();
          }}
        >
          <Icons.PlusIcon color="#fff" size={24} />
        </TouchableOpacity>
      )
    });
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      {isLoading && page === 1 ? (
        <LoadingIndicator />
      ) : (
        <>
          <TextInput
            style={styles.searchBox}
            placeholder="search model name .."
            placeholderTextColor={COLORS.gray10}
            value={search}
            onChangeText={handleSearchChange}
            fontFamily={FONTS.regular}
          />

          {/* Tabs */}
          <View style={styles.tabContainer}>
            {['All', 'Enable', 'Disable'].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, activeTab === tab && styles.activeTab]}
                onPress={() => {
                  setActiveTab(tab);
                  setPage(1);
                }}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Brand List */}
          <View style={styles.innerContainer}>
            <View style={styles.GrBrand}>
              <FlatList
                data={getAllModels || []}
                renderItem={({ item }) => (
                  <BoxComponent
                    fullForm={item?.name}
                    Pimage={item?.icon}
                    onPressEdit={() => handleDelete(item, 'edit')}
                    onPressDelete={() => handleDelete(item, '')}
                    status={item?.disable}
                    deleteIcon={activeTab === 'Disable' ? false : true}
                    editIcon={activeTab === 'Disable' ? true : false}
                    onpressBox={() => navigation.navigate("GrModelcategory", { mId: item?._id, bname: route?.params?.name, mname: item?.name })}
                  />
                )}
                keyExtractor={(item) => (item?._id ? item._id.toString() : Math.random().toString())}
                ListEmptyComponent={<EmptyContainer iconColor="#aaa" />}
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                onRefresh={handleRefresh}
                refreshing={refreshing}
                ListFooterComponent={
                  hasMore ? (
                    <ActivityIndicator
                      color={COLORS.white}
                      size="small"
                      style={{ marginVertical: SIZES.height * 0.012 }}
                    />
                  ) : null
                }
              />
            </View>
          </View>
        </>
      )}

      {/* Create/Edit Modal */}
      <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create Models</Text>

            <View style={styles.toggleContainer}>
              <Text style={styles.fieldText}>Showing on screen: </Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => setmodelData(prev => ({ ...prev, disable: !prev.disable }))}
              >
                <Text style={styles.fieldText}>{modelData.disable ? 'No' : 'Yes'}</Text>
              </TouchableOpacity>
            </View>

            {/* Brand Name */}
            <TextInput
              style={styles.input}
              placeholderTextColor={COLORS.gray30}
              placeholder="Model Name"
              value={modelData.name}
              onChangeText={(text) => setmodelData(prev => ({ ...prev, name: text }))}
            />

            {/* Image Picker */}
            <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
              <Text style={{ color: COLORS.gray60, fontFamily: FONTS.bold }}>
                {modelData.icon ? 'Change Image' : 'Select Image'}
              </Text>
            </TouchableOpacity>
            {modelData.icon && (
              <Image
                source={{
                  uri:
                    typeof modelData.icon === 'string'
                      ? `${http2.endsWith('/') ? http2 : http2 + '/'}${modelData.icon}`
                      : modelData.icon.path || modelData.icon.uri
                }}
                style={styles.previewImage}
              />
            )}

              <View style={[styles.tabContainer, { alignItems: 'center', justifyContent: 'center', gap: SIZES.width * .04 }]}>
                              <Text style={styles.fieldText}>Adding to: </Text>
                              {['AllCategory', 'SelectedCategory'].map((tab) => (
                                <TouchableOpacity
                                  key={tab}
                                  style={[styles.tab, { padding: 5 }, addTo === tab && styles.activeTab]}
                                  onPress={() => {
                                    setAddTo(tab)
                                    if (tab === 'SelectedCategory') {
                                      setCategoryModal(true)
                                    }
                                  }}
                                >
                                  <Text style={[styles.tabText, addTo === tab && styles.activeTabText]}>{tab}</Text>
                                </TouchableOpacity>
                              ))}
                            </View>
            
                            {/* Display Selected Models */}
                            {addTo === 'SelectedCategory' && selectedCategoryIds?.length > 0 && (
                              <View style={styles.selectedModelsContainer}>
                                <Text style={styles.fieldText}>Selected Categories:</Text>
                                {getAllCategory?.data
                                  ?.filter((category) => selectedCategoryIds.includes(category?._id))
                                  .map((category, index) => (
                                    <Text key={index} style={styles.fieldText}>
                                      {category?.name}
                                    </Text>
                                  ))}
                              </View>
                            )}

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                {isUpdating || isCreating ? <ActivityIndicator color={COLORS.lightCyan} size="small" /> : <Text style={styles.buttonText}>Submit</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>


        <Modal animationType="slide" transparent={true} visible={CategoryModal} onRequestClose={() => setCategoryModal(false)}>
              <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  <Text style={styles.modalTitle}>Select Categories</Text>
                  <FlatList
                    data={getAllCategory?.data || []}
                    renderItem={({ item }) => (
                      <View style={styles.modalItem}>
                        <CheckBox
                          value={selectedCategoryIds.includes(item?._id)}
                          onValueChange={() => handleCategorySelection(item?._id)}
                          tintColors={{ true: COLORS.primary2, false: COLORS.gray30 }}
                        />
                        <Text style={[styles.fieldText, { backgroundColor: COLORS.transparent, color: COLORS.white, fontSize: SIZES.width * .04 }]}>{item?.name}</Text>
                      </View>
                    )}
                    keyExtractor={(item) => item?.toString()}
                  />
                  <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.cancelButton} onPress={() => setCategoryModal(false)}>
                      <Text style={styles.buttonText}>Add</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
    </SafeAreaView>
  );
};

export default GrModels;
