import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, SIZES } from '../../../constants';
import {
  useCreateGrMutation,
  useGetAllSubGrQuery,
  useUpdateGrMutation,
} from '../../../redux/Slices/grApiSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GrValue = ({ route }) => {
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isGrSubCategoryModalVisible, setIsGrSubCategoryModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    value: [''],
    approxValue: '',
    minToleranceInPercent: '',
    maxToleranceInPercent: '',
    disable: false,
  });
  const [originalValues, setOriginalValues] = useState([]);
  const previousData = route?.params?.item;
  const [newGrSubCategory, setNewGrSubCategory] = useState({
    name: '',
    value: [''],
    approxValue: '',
    minToleranceInPercent: '',
    maxToleranceInPercent: '',
    parentId: previousData?._id,
    disable: false,
  });


  const { data: getAllSubGr, isLoading, isError, error, refetch } =
    useGetAllSubGrQuery(previousData?.categoryId?._id);
  const [createGr, { isLoading: isCreating }] = useCreateGrMutation();
  const [updateGr, { isLoading: isUpdating }] = useUpdateGrMutation();

  const handleInputChange = useCallback((field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: field.includes('ToleranceInPercent')
        ? value.replace(/[^0-9]/g, '')
        : value,
    }));
  }, []);

  const handleGrSubCategoryInputChange = useCallback((field, value) => {
    setNewGrSubCategory(prev => ({
      ...prev,
      [field]: field.includes('ToleranceInPercent')
        ? value.replace(/[^0-9]/g, '')
        : value,
    }));
  }, []);

  const handleAddValue = useCallback((isGrSubCategory = false) => {
    if (isGrSubCategory) {
      setNewGrSubCategory(prev => ({ ...prev, value: [...prev.value, ''] }));
    } else {
      setFormData(prev => ({ ...prev, value: [...prev.value, ''] }));
    }
  }, []);

  const handleValueChange = useCallback((index, value, isGrSubCategory = false) => {
    if (isGrSubCategory) {
      setNewGrSubCategory(prev => {
        const updatedValue = [...prev.value];
        updatedValue[index] = value;
        return { ...prev, value: updatedValue };
      });
    } else {
      setFormData(prev => {
        const updatedValue = [...prev.value];
        updatedValue[index] = value;
        return { ...prev, value: updatedValue };
      });
    }
  }, []);

  const handleDeleteValue = useCallback((index, isGrSubCategory = false) => {
    if (isGrSubCategory) {
      setNewGrSubCategory(prev => {
        const updatedValue = prev.value.filter((_, i) => i !== index);
        return { ...prev, value: updatedValue.length ? updatedValue : [''] };
      });
    } else {
      setFormData(prev => {
        const updatedValue = prev.value.filter((_, i) => i !== index);
        return { ...prev, value: updatedValue.length ? updatedValue : [''] };
      });
    }
  }, []);

  const handleCreateSubCategory = useCallback(async () => {
    if (
      !newGrSubCategory.name ||
      !newGrSubCategory.approxValue ||
      !newGrSubCategory.value[0]
    ) {
      return;
    }

    try {
      const storedStaffId = await AsyncStorage.getItem('@USER_ID');
      if (!storedStaffId) return;

      const newSubGrData = {
        name: newGrSubCategory.name,
        value: newGrSubCategory.value.filter(v => v.trim()),
        correctValue: newGrSubCategory.approxValue,
        minToleranceInPercent: Number(newGrSubCategory.minToleranceInPercent) || 0,
        maxToleranceInPercent: Number(newGrSubCategory.maxToleranceInPercent) || 0,
        parentId: previousData?._id,
        disable: newGrSubCategory.disable,
      };

      await createGr({ staffId: storedStaffId, data: newSubGrData }).unwrap();
      refetch();
      setNewGrSubCategory({
        name: '',
        value: [''],
        approxValue: '',
        minToleranceInPercent: '',
        maxToleranceInPercent: '',
        parentId: previousData?._id,
        disable: false,
      });
      setIsGrSubCategoryModalVisible(false);
    } catch (err) {}
  }, [newGrSubCategory, createGr, refetch, previousData?._id]);

  const handleUpdateSubCategory = useCallback(async () => {
    const cleanedValues = formData.value.filter(v => v.trim());
    const newOrUpdatedValues = cleanedValues.filter(
      v => !originalValues.includes(v)
    );

    const updatedSubGrData = {
      id: formData.id,
      name: formData.name,
      value: newOrUpdatedValues,
      correctValue: formData.approxValue,
      minToleranceInPercent: Number(formData.minToleranceInPercent) || 0,
      maxToleranceInPercent: Number(formData.maxToleranceInPercent) || 0,
      disable: formData.disable,
    };

    try {
      const storedStaffId = await AsyncStorage.getItem('@USER_ID');
      if (!storedStaffId) return;

      await updateGr({
        CatId: formData.id,
        staffId: storedStaffId,
        data: updatedSubGrData,
      }).unwrap();
      refetch();
      setIsEditModalVisible(false);
    } catch (err) {}
  }, [formData, originalValues, updateGr, refetch]);

  const renderInput = useCallback(
    (field, label, isGrSubCategory = false) => (
      <View style={styles.inputContainer}>
        <Text style={styles.label}>{label} *</Text>
        <TextInput
          style={styles.input}
          value={
            isGrSubCategory
              ? String(newGrSubCategory[field])
              : String(formData[field])
          }
          onChangeText={text =>
            isGrSubCategory
              ? handleGrSubCategoryInputChange(field, text)
              : handleInputChange(field, text)
          }
          placeholder={`Enter ${label}`}
          placeholderTextColor="#A0A0A0"
          keyboardType={
            field.includes('ToleranceInPercent') ? 'numeric' : 'default'
          }
        />
      </View>
    ),
    [formData, newGrSubCategory, handleInputChange, handleGrSubCategoryInputChange]
  );

  const renderValuesInput = useCallback(
    (isGrSubCategory = false) => (
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Values *</Text>
        {(isGrSubCategory ? newGrSubCategory.value : formData.value).map(
          (value, index) => (
            <View key={index} style={styles.valueRow}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                value={value}
                onChangeText={text =>
                  handleValueChange(index, text, isGrSubCategory)
                }
                placeholder="Enter value"
                placeholderTextColor="#A0A0A0"
              />
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => handleDeleteValue(index, isGrSubCategory)}
              >
                <Text style={styles.actionButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          )
        )}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => handleAddValue(isGrSubCategory)}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
    ),
    [formData.value, newGrSubCategory.value, handleAddValue, handleValueChange, handleDeleteValue]
  );

  const renderRadioGroup = useCallback(
    (field, label, options, isGrSubCategory = false) => (
      <View style={styles.inputContainer}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.radioGroup}>
          {options.map(option => (
            <TouchableOpacity
              key={option.label}
              style={[
                styles.radioOption,
                (isGrSubCategory
                  ? newGrSubCategory[field]
                  : formData[field]) === option.value &&
                  styles.radioOptionSelected,
              ]}
              onPress={() =>
                isGrSubCategory
                  ? handleGrSubCategoryInputChange(field, option.value)
                  : handleInputChange(field, option.value)
              }
            >
              <View
                style={[
                  styles.radioCircle,
                  (isGrSubCategory
                    ? newGrSubCategory[field]
                    : formData[field]) === option.value &&
                    styles.radioCircleSelected,
                ]}
              />
              <Text style={styles.radioLabel}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    ),
    [formData, newGrSubCategory, handleInputChange, handleGrSubCategoryInputChange]
  );

  if (isLoading || isCreating || isUpdating) {
    return (
      <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00DDEB" />
          <Text style={styles.loadingText}>Loading</Text>
        </View>
      </LinearGradient>
    );
  }

  if (isError) {
    return (
      <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            Error: {error?.data?.message || 'Failed to load subcategories'}
          </Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.header}>{previousData?.name} Category</Text>
        </View>

        {/* Table */}
        <View style={styles.listContainer}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderText}>NAME</Text>
            <Text style={styles.tableHeaderText}>Approx</Text>
            <Text style={styles.tableHeaderText}>Min Tol%</Text>
            <Text style={styles.tableHeaderText}>Max Tol%</Text>
            <Text style={styles.tableHeaderText}>ACTION</Text>
          </View>
          <FlatList
            data={getAllSubGr?.data}
            keyExtractor={item => item._id}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.tableRow,
                  item.disable ? { borderColor: 'red' } : { borderColor: 'green' },
                ]}
              >
                <Text style={styles.tableCell}>{item.name}</Text>
                <Text style={styles.tableCell}>{item.correctValue || 'NA'}</Text>
                <Text style={styles.tableCell}>{item.minToleranceInPercent || 0}</Text>
                <Text style={styles.tableCell}>{item.maxToleranceInPercent || 0}</Text>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => {
                    const values = item?.value?.length ? item?.value : [''];
                    setFormData({
                      id: item?._id,
                      name: item?.name || '',
                      value: values,
                      approxValue: String(item?.correctValue || ''),
                      minToleranceInPercent: String(item?.minToleranceInPercent || ''),
                      maxToleranceInPercent: String(item?.maxToleranceInPercent || ''),
                      disable: item?.disable || false,
                    });
                    setOriginalValues(values);
                    setIsEditModalVisible(true);
                  }}
                >
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>

        {/* Create Button */}
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => setIsGrSubCategoryModalVisible(true)}
        >
          <LinearGradient colors={['#6B48FF', '#00DDEB']} style={styles.buttonGradient}>
            <Text style={styles.buttonText}>Create GR SubCategory</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Edit Modal */}
        <Modal visible={isEditModalVisible} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.modalContent}>
              <Text style={styles.modalHeader}>Edit GR SubCategory</Text>
              <ScrollView contentContainerStyle={styles.modalScrollContent}>
                <View style={styles.formContainer}>
                  {renderInput('name', 'SubCategory Name')}
                  {renderValuesInput()}
                  {renderInput('approxValue', 'Approx Value')}
                  {renderInput('minToleranceInPercent', 'Min Tolerance (%)')}
                  {renderInput('maxToleranceInPercent', 'Max Tolerance (%)')}
                  {renderRadioGroup('disable', 'Show on Screen', [
                    { label: 'Yes', value: false },
                    { label: 'No', value: true },
                  ])}
                </View>
                <View style={styles.buttonContainer}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => setIsEditModalVisible(false)}
                  >
                    <LinearGradient colors={['#FF6F61', '#FF3D00']} style={styles.buttonGradient}>
                      <Text style={styles.buttonText}>Cancel</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleUpdateSubCategory}
                  >
                    <LinearGradient colors={['#6B48FF', '#00DDEB']} style={styles.buttonGradient}>
                      <Text style={styles.buttonText}>Submit</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </LinearGradient>
          </View>
        </Modal>

        {/* Create Modal */}
        <Modal visible={isGrSubCategoryModalVisible} transparent animationType="slide">
          <View style={styles.modalContainer}>
            <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.modalContent}>
              <Text style={styles.modalHeader}>Create GR SubCategory</Text>
              <ScrollView contentContainerStyle={styles.modalScrollContent}>
                <View style={styles.formContainer}>
                  {renderInput('name', 'GR SubCategory Name', true)}
                  {renderValuesInput(true)}
                  {renderInput('approxValue', 'Approx Value', true)}
                  {renderInput('minToleranceInPercent', 'Min Tolerance (%)', true)}
                  {renderInput('maxToleranceInPercent', 'Max Tolerance (%)', true)}
                  {renderRadioGroup(
                    'disable',
                    'Show on Screen',
                    [
                      { label: 'Yes', value: false },
                      { label: 'No', value: true },
                    ],
                    true
                  )}
                </View>
                <View style={styles.buttonContainer}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => setIsGrSubCategoryModalVisible(false)}
                  >
                    <LinearGradient colors={['#FF6F61', '#FF3D00']} style={styles.buttonGradient}>
                      <Text style={styles.buttonText}>Cancel</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleCreateSubCategory}
                  >
                    <LinearGradient colors={['#6B48FF', '#00DDEB']} style={styles.buttonGradient}>
                      <Text style={styles.buttonText}>Submit</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </LinearGradient>
          </View>
        </Modal>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    paddingVertical: SIZES.height * 0.005,
  },
  header: {
    fontSize: SIZES.width * 0.06,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 1,
  },
  listContainer: {
    flex: 1,
    width: SIZES.width * 0.94,
    alignSelf: 'center',
    paddingBottom: SIZES.height * 0.1,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SIZES.height * 0.015,
    borderBottomWidth: 1,
    borderBottomColor: '#555',
  },
  tableHeaderText: {
    fontSize: SIZES.width * 0.04,
    fontWeight: '600',
    color: '#A0A0A0',
    flex: 1,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.height * 0.01,
    borderWidth: 1,
    marginVertical: SIZES.height * 0.005,
    width: SIZES.width * 0.92,
    alignSelf: 'center',
    borderRadius: 10,
  },
  tableCell: {
    fontSize: SIZES.width * 0.045,
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
  },
  editButton: {
    width: SIZES.width * 0.25,
    paddingVertical: SIZES.height * 0.01,
    backgroundColor: '#6B48FF',
    borderRadius: 5,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#FFFFFF',
    fontSize: SIZES.width * 0.035,
  },
  emptyText: {
    color: '#A0A0A0',
    fontSize: SIZES.width * 0.05,
    textAlign: 'center',
  },
  createButton: {
    position: 'absolute',
    bottom: SIZES.height * 0.03,
    left: SIZES.width * 0.03,
    right: SIZES.width * 0.03,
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
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: SIZES.width * 0.9,
    height: SIZES.height * 0.9,
    alignSelf: 'center',
    borderRadius: 12,
  },
  modalScrollContent: {
    padding: SIZES.width * 0.05,
  },
  modalHeader: {
    fontSize: SIZES.width * 0.04,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: SIZES.height * 0.03,
  },
  formContainer: {
    backgroundColor: '#1E1E2F',
    borderRadius: 12,
    padding: SIZES.width * 0.05,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  inputContainer: {
    marginBottom: SIZES.height * 0.025,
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
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.height * 0.01,
    gap: SIZES.width * 0.02,
  },
  actionButton: {
    backgroundColor: '#FF3D00',
    padding: SIZES.width * 0.02,
    borderRadius: 5,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: SIZES.width * 0.035,
    width: SIZES.width * .15,
    textAlign: "center"
  },
  addButton: {
    backgroundColor: '#666',
    padding: SIZES.width * 0.02,
    borderRadius: 5,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: SIZES.width * 0.035,
  },
  radioGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.width * 0.03,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.width * 0.025,
    borderRadius: 8,
    backgroundColor: '#2A2A3C',
  },
  radioOptionSelected: {
    backgroundColor: '#6B48FF',
  },
  radioCircle: {
    width: SIZES.width * 0.05,
    height: SIZES.width * 0.05,
    borderRadius: SIZES.width * 0.025,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    marginRight: SIZES.width * 0.02,
  },
  radioCircleSelected: {
    backgroundColor: '#00DDEB',
    borderColor: '#00DDEB',
  },
  radioLabel: {
    fontSize: SIZES.width * 0.04,
    width: SIZES.width * 0.2,
    color: '#FFFFFF',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SIZES.height * 0.03,
    marginBottom: SIZES.height * 0.03,
    gap: SIZES.width * 0.03,
  },
  button: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 18,
    marginTop: 10,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#FF6F61',
    fontSize: 18,
    textAlign: 'center',
  },
});

export default GrValue;