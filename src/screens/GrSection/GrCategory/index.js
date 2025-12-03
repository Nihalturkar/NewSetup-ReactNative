import { View, Text, SafeAreaView, FlatList, TouchableOpacity, Modal, TextInput, Image, ToastAndroid, PermissionsAndroid, Alert, Platform, ActivityIndicator } from 'react-native'
import React, { useState, useEffect } from 'react'
import { styles } from './styles'
import { useGetAllGrCategoryQuery, useCreateGrCategoryMutation, useUpdateGrCategoryMutation, useGetAllModalsByCategoryIdQuery } from '../../../redux/Slices/grApiSlice'
import BoxComponent from '../../../components/boxComponent'
import * as Icons from 'react-native-heroicons/solid'
import { launchImageLibrary } from 'react-native-image-picker'
import { COLORS, FONTS, SIZES } from '../../../constants'
import { http2 } from '../../../services/rtkApi'
import AsyncStorage from '@react-native-async-storage/async-storage'
import CheckBox from '@react-native-community/checkbox'
import LoadingIndicator from '../../../components/Loading'
import EmptyContainer from '../../../components/EmptyContainer'

const GrCategory = ({ navigation }) => {
  const [createGrCategory, { isLoading: isCreating }] = useCreateGrCategoryMutation()
  const [updateGrCategory, { isLoading: isUpdating }] = useUpdateGrCategoryMutation()

  const [modalVisible, setModalVisible] = useState(false)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentCategory, setCurrentCategory] = useState(null)
  const [addTo, setAddTo] = useState('AllModels')
  const [modalsModal, setModalsModal] = useState(false)
  const [selectedModelIds, setSelectedModelIds] = useState([])
  const [categoryData, setCategoryData] = useState({
    name: '',
    icon: null,
    grFields: [],
    disable: false,
  })
  const [newField, setNewField] = useState('')
  const [activeTab, setActiveTab] = useState('All');

  let Tab;
  if (activeTab === "All") {
    Tab = null;
  } else if (activeTab === "Enable") {
    Tab = false;
  } else if (activeTab === "Disable") {
    Tab = true;
  }


  const { data: getAllCategory, isLoading, isFetching, error, refetch } =
    useGetAllGrCategoryQuery(Tab);

  const { data: AllModals, isLoading: modalLoading } = useGetAllModalsByCategoryIdQuery(currentCategory?._id, { skip: !currentCategory?._id })

  const requestStoragePermission = async () => {
    try {
      const permissionType =
        Platform.Version >= 33
          ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
          : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE

      const granted = await PermissionsAndroid.request(permissionType, {
        title: 'Photo Library Permission',
        message: 'App needs access to your photos to select category images.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      })

      return granted === PermissionsAndroid.RESULTS.GRANTED
    } catch (err) {
      console.warn('Permission error:', err)
      return false
    }
  }


  // Image Picker
  const pickImage = async () => {
    if (Platform.OS === 'android') {
      const hasPermission = await requestStoragePermission()
      if (!hasPermission) {
        Alert.alert('Permission Denied', 'Storage permission is required to access the photo library.')
        return
      }
    }
    const options = {
      mediaType: 'photo',
      quality: 1,
      maxWidth: 300,
      maxHeight: 300,
    }
1
    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker')
      } else if (response.errorCode) {
        Alert.alert('Error', `ImagePicker Error: ${response.errorMessage}`)
      } else if (response.assets && response.assets.length > 0) {
        const asset = response.assets[0]
        const image = {
          path: asset.uri,
          type: asset.type,
          name: asset.fileName,
        }
        setCategoryData({ ...categoryData, icon: image })
      } else {
        console.warn('Unexpected image picker response:', response)
      }
    })
  }

  // Handle form submission
  const handleSubmit = async () => {
    try {
      const userId = await AsyncStorage.getItem('@USER_ID')
      if (!userId) throw new Error('User ID not found.')

      if (!categoryData.name.trim()) {
        Alert.alert('Missing Field', 'Please enter a category name.')
        return
      }

      const baseData = {
        name: categoryData.name,
        icon: categoryData.icon,
        disable: categoryData.disable,
      }

      if (isEditMode) {
        const newFieldValue = newField.trim()

        const updatePayload = {
          ...baseData,
          // grFields: newFieldValue || categoryData.grFields.join(','),
          AddingType: addTo,
          ...(addTo === 'SelectedModel' && { modelIds: selectedModelIds }),
        }

        await updateGrCategory({
          adminId: userId,
          categoryId: currentCategory._id,
          data: updatePayload,
        }).unwrap()
      } else {
        if (!categoryData.grFields.length && !newField.trim()) {
          Alert.alert('Missing Field', 'Please add at least one GR field.')
          return
        }

        const cleanedCategoryData = {
          ...baseData,
          grFields: [...categoryData.grFields, ...(newField.trim() ? [newField.trim()] : [])],
          AddingType: addTo,
          ...(addTo === 'SelectedModel' && { modelIds: selectedModelIds }),
        }

        await createGrCategory({
          adminId: userId,
          data: cleanedCategoryData,
        }).unwrap()
      }

      setModalVisible(false)
      resetForm()
      ToastAndroid.show(isEditMode ? 'Category updated successfully' : 'Category created successfully', ToastAndroid.SHORT)
    } catch (err) {
      console.error('Submit error:', err)
      Alert.alert('Error', 'Failed to save category. Please try again.')
    }
  }

  // Reset form
  const resetForm = () => {
    setCategoryData({
      name: '',
      icon: null,
      grFields: [],
      disable: false,
    })
    setNewField('')
    setAddTo('AllModels')
    setSelectedModelIds([])
    setIsEditMode(false)
    setCurrentCategory(null)
  }

  // Add new field
  const addField = () => {
    if (newField.trim()) {
      setCategoryData({
        ...categoryData,
        grFields: [...categoryData.grFields, newField.trim()],
      })
      setNewField('')
    }
  }

  // Edit category
  const handleEdit = (category) => {
    setCurrentCategory(category)
    setCategoryData({
      name: category.name,
      icon: category.icon,
      grFields: category.grFields || [],
      disable: category.disable || false,
    })
    setAddTo(category.AddingType || 'AllModels')
    setSelectedModelIds(category.modelIds || [])
    setIsEditMode(true)
    setModalVisible(true)
  }

  const handleDelete = async (item) => {
    try {
      const userId = await AsyncStorage.getItem('@USER_ID')
      const updatePayload = {
        disable: true
      }
      Alert.alert('disable', `Are you sure you want to disable "${item?.name}"?`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'disable',
          style: 'destructive',
          onPress: async () => {
            try {
              await updateGrCategory({
                adminId: userId,
                categoryId: item?._id,
                data: updatePayload,
              }).unwrap()
              if (res?.success) {
                ToastAndroid.show('Data disabled successfully', ToastAndroid.SHORT);
                refetch()
              }
            } catch (err) {
            }
          },
        },
      ]);
    }
    catch (err) {
      console.log(error)
    }
  }

  // Handle modal selection
  const handleModalSelection = (modalId) => {
    setSelectedModelIds((prev) =>
      prev.includes(modalId) ? prev.filter((id) => id !== modalId) : [...prev, modalId]
    )
  }



  navigation.setOptions({
    headerShown: true,
    title: 'Gr Categories',
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontWeight: 'bold',
    },
    headerRight: () => (
      <TouchableOpacity onPress={() => {
        setModalVisible(true)
        setIsEditMode(false)
        resetForm()
      }}>
        <Icons.PlusIcon color="#fff" size={24} />
      </TouchableOpacity>
    ),
  })

  return (
    <SafeAreaView style={styles.container}>
      {isLoading ?
        <LoadingIndicator />
        :
        <>
          {/* Tabs */}
          < View style={styles.tabContainer}>
            {['All', 'Enable', 'Disable'].map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, activeTab === tab && styles.activeTab]}
                onPress={() => {
                  setActiveTab(tab)
                }}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Category List */}
          <View style={styles.innerContainer}>
            <View style={styles.GrCategory}>
              <FlatList
                data={getAllCategory?.data || []}
                renderItem={({ item }) => (
                  <BoxComponent
                    fullForm={item?.name}
                    Pimage={item?.icon}
                    showIcons
                    editIcon
                    shortName={item?.grFields?.join(', ')}
                    onPressEdit={() => handleEdit(item)}
                    onPressDelete={() => handleDelete(item)}
                    status={item?.disable}
                    deleteIcon={activeTab =="Disable" ? false :true}
                  />
                )}
                keyExtractor={(item) => item?._id.toString()}
                ListEmptyComponent={
                  <EmptyContainer
                    iconColor="#aaa"
                  />
                }
              />
            </View>
          </View>
        </>

      }

      {/* Create/Edit Modal */}
      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{isEditMode ? 'Edit Category' : 'Create Category'}</Text>

            {/* Enable/Disable Toggle */}
            <View style={styles.toggleContainer}>
              <Text style={styles.fieldText}>Showing on screen: </Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => setCategoryData({ ...categoryData, disable: !categoryData.disable })}
              >
                <Text style={styles.fieldText}>{categoryData.disable ? 'No' : 'Yes'}</Text>
              </TouchableOpacity>
            </View>

            {/* Category Name */}
            <TextInput
              style={styles.input}
              placeholderTextColor={COLORS.gray30}
              placeholder="Category Name"
              value={categoryData.name}
              onChangeText={(text) => setCategoryData({ ...categoryData, name: text })}
            />

            {/* Image Picker */}
            <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
              <Text style={{ color: COLORS.gray60, fontFamily: FONTS.bold }}>{categoryData.icon ? 'Change Image' : 'Select Image'}</Text>
            </TouchableOpacity>
            {categoryData.icon && (
              <Image
                source={{
                  uri:
                    typeof categoryData.icon === 'string'
                      ? `${http2.endsWith('/') ? http2 : http2 + '/'}${categoryData.icon}`
                      : categoryData.icon.path || categoryData.icon.uri,
                }}
                style={styles.previewImage}
              />
            )}

            {/* GR Fields */}
            <View style={styles.fieldContainer}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Ex: field1, field2, field3"
                placeholderTextColor={COLORS.gray30}
                value={newField}
                onChangeText={setNewField}
              />
              <TouchableOpacity style={styles.addButton} onPress={addField}>
                <Text style={styles.fieldText}>Add Field</Text>
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SIZES.width * .02 }}>
              {categoryData.grFields.map((field, index) => (
                <Text key={index} style={styles.fieldText}>{field}</Text>
              ))}
            </View>



            {/* Adding To Selection */}
            {isEditMode ?
              <>
                <View style={[styles.tabContainer, { alignItems: 'center', justifyContent: 'center', gap: SIZES.width * .04 }]}>
                  <Text style={styles.fieldText}>Adding to: </Text>
                  {['AllModels', 'SelectedModel'].map((tab) => (
                    <TouchableOpacity
                      key={tab}
                      style={[styles.tab, { padding: 5 }, addTo === tab && styles.activeTab]}
                      onPress={() => {
                        setAddTo(tab)
                        if (tab === 'SelectedModel') {
                          setModalsModal(true)
                        }
                      }}
                    >
                      <Text style={[styles.tabText, addTo === tab && styles.activeTabText]}>{tab}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Display Selected Models */}
                {addTo === 'SelectedModel' && selectedModelIds.length > 0 && (
                  <View style={styles.selectedModelsContainer}>
                    <Text style={styles.fieldText}>Selected Models:</Text>
                    {AllModals?.data
                      ?.filter((modal) => selectedModelIds.includes(modal?._id))
                      .map((modal, index) => (
                        <Text key={index} style={styles.fieldText}>
                          {modal.name}
                        </Text>
                      ))}
                  </View>
                )}
              </>
              : null}

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                {
                  isUpdating || isCreating ?
                    <ActivityIndicator color={COLORS.lightCyan} size="small" />
                    :
                    <Text style={styles.buttonText}>Submit</Text>
                }
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modals Selection Modal */}
      <Modal animationType="slide" transparent={true} visible={modalsModal} onRequestClose={() => setModalsModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Models</Text>
            <FlatList
              data={AllModals?.data || []}
              renderItem={({ item }) => (
                <View style={styles.modalItem}>
                  <CheckBox
                    value={selectedModelIds.includes(item?.modelId?._id)}
                    onValueChange={() => handleModalSelection(item?.modelId?._id)}
                    tintColors={{ true: COLORS.primary2, false: COLORS.gray30 }}
                  />
                  <Text style={[styles.fieldText, { backgroundColor: COLORS.transparent, color: COLORS.white, fontSize: SIZES.width * .04 }]}>{item?.modelId?.name}</Text>
                </View>
              )}
              keyExtractor={(item) => item?.toString()}
            />
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalsModal(false)}>
                <Text style={styles.buttonText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView >
  )
}

export default GrCategory