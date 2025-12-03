import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    SafeAreaView,
    StyleSheet,
    ActivityIndicator,
    FlatList,
    RefreshControl,
    TouchableOpacity,
    Alert,
    Image,
    Modal,
    ScrollView,
    TextInput,
    ToastAndroid,
} from 'react-native';
import { COLORS, images, SIZES } from '../../constants';
import LinearGradient from 'react-native-linear-gradient';
import { useCreateFullFormMutation, useDeleteFullformMutation, useGetAllFullFormQuery, useUpdateFullFormMutation } from '../../redux/Slices/fullFormApiSlice';
import BoxComponent from '../../components/boxComponent';

const FullForm = ({ navigation, route }) => {
    const name = (route?.params?.name || '').toLowerCase();
    const [createData, { isLoading: isCreating, isError: createError, isSuccess: createSuccess }] = useCreateFullFormMutation();
    const [updateData, { isLoading: isUpdating, isError: updateError, isSuccess: updateSuccess }] = useUpdateFullFormMutation();
    const [deleteData, { isLoading: isDeleting, isError: deleteError, isSuccess: deleteSuccess }] = useDeleteFullformMutation();
    const [submitting, setSubmitting] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [topic, setTopic] = useState('');
    const [description, setDescription] = useState('');
    const [currentItem, setCurrentItem] = useState(null);
    const [search, setSearch] = useState('');
    const { data: catData, isLoading, isError, error, refetch } = useGetAllFullFormQuery(search);



    const [refreshing, setRefreshing] = useState(false);

    const handleEdit = (item) => {
        setCurrentItem(item);
        setTopic(item?.fullForm || '');
        setDescription(item?.shortName || '');
        setEditModalVisible(true);
    };

    const handleUpdate = async () => {
        if (!currentItem) return;
        console.log("curr", currentItem)
        setSubmitting(true);
        try {
            const data = { fullForm: topic, shortName: description };
            const res = await updateData({ data: data, CatId: currentItem?._id }).unwrap();
            if (res?.success) {
                ToastAndroid.show('Data updated successfully', ToastAndroid.SHORT);
                setEditModalVisible(false);
                setTopic('');
                setDescription('');
                refetch()
                setCurrentItem(null);
            }
        } catch (err) {
            console.log(err)
            ToastAndroid.show('Failed to update data', ToastAndroid.SHORT);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = (item) => {
        Alert.alert('Delete', `Are you sure you want to delete "${item.shortName}"?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    try {
                        const res = await deleteData(item?._id).unwrap();
                        console.log("res", res)
                        if (res?.success) {
                            ToastAndroid.show('Data deleted successfully', ToastAndroid.SHORT);
                            refetch()
                        }
                    } catch (err) {
                        ToastAndroid.show('Failed to delete data', ToastAndroid.SHORT);
                    }
                },
            },
        ]);
    };

    const handleCreateData = async () => {
        if (topic == '' || description == '') {
            return ToastAndroid.show('please fill both the field.. ', ToastAndroid.SHORT);
        }

        setSubmitting(true);
        try {
            const data = { fullForm: topic, shortName: description };
            const res = await createData({ data }).unwrap();
            console.log("res", res)
            if (res?.success) {
                ToastAndroid.show('Data created successfully', ToastAndroid.SHORT);
                setModalVisible(false);
                setTopic('');
                refetch();
                setDescription('');
            }
        } catch (err) {
            console.log(err)
            ToastAndroid.show('Failed to create data', ToastAndroid.SHORT);
            setSubmitting(false);
        } finally {
            setSubmitting(false);
        }
    };

    const renderItem = ({ item, index }) => (
        <BoxComponent
            fullForm={item?.fullForm}
            shortName={item.shortName}
            editIcon
            onPressDelete={() => handleDelete(item)}
            onPressEdit={() => handleEdit(item)}
        />

    );

    const renderEmptyComponent = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>There are no records to display</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {isLoading ? (
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <ActivityIndicator size="large" color={COLORS.white} />
                </View>
            ) : (
                <View style={{ height: SIZES.height * .9 }}>
                    <TextInput
                        style={styles.searchBox}
                        placeholder='Search fullForm...'
                        placeholderTextColor={COLORS.white}
                        value={search}
                        onChangeText={(text) => setSearch(text)}
                    />
                    <FlatList
                        data={catData?.data || []}
                        keyExtractor={(item, index) => item._id || index.toString()}
                        renderItem={renderItem}
                        // refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                        ListEmptyComponent={renderEmptyComponent}
                        contentContainerStyle={{ padding: 16 }}
                    />
                </View>
            )}
            <TouchableOpacity style={styles.createButton} onPress={() => setModalVisible(true)}>
                <LinearGradient colors={['#6B48FF', '#00DDEB']} style={styles.buttonGradient}>
                    <Text style={styles.buttonText}>Add Data</Text>
                </LinearGradient>
            </TouchableOpacity>
            {/* Create Data Modal */}
            <Modal animationType="fade" visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
                <View style={styles.modalContainer}>
                    <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.modalContent}>
                        <Text style={styles.modalHeader}>Create Data</Text>
                        <ScrollView contentContainerStyle={styles.modalScrollContent}>
                            <View style={styles.formContainer}>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Full Form</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={topic}
                                        onChangeText={(text) => setTopic(text)}
                                        placeholder="Enter FullForm"
                                        placeholderTextColor="#A0A0A0"
                                    />
                                </View>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Short Form</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={description}
                                        onChangeText={(text) => setDescription(text)}
                                        placeholder="Enter ShortForm..."
                                        placeholderTextColor="#A0A0A0"
                                    />
                                </View>
                            </View>
                            <View style={styles.buttonContainer}>
                                <TouchableOpacity
                                    style={styles.button}
                                    onPress={() => {
                                        setModalVisible(false);
                                        setTopic('');
                                        setDescription('');
                                    }}
                                >
                                    <LinearGradient colors={['#FF6F61', '#FF3D00']} style={styles.buttonGradient}>
                                        <Text style={styles.buttonText}>Cancel</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.button}
                                    onPress={handleCreateData}
                                    disabled={isCreating}
                                >
                                    <LinearGradient
                                        colors={isCreating ? ['#555', '#555'] : ['#6B48FF', '#00DDEB']}
                                        style={styles.buttonGradient}
                                    >
                                        {isCreating ? (
                                            <ActivityIndicator size="small" color="#FFFFFF" />
                                        ) : (
                                            <Text style={styles.buttonText}>Submit</Text>
                                        )}
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </LinearGradient>
                </View>
            </Modal>

            <Modal animationType="fade" visible={editModalVisible} onRequestClose={() => setEditModalVisible(false)}>
                <View style={styles.modalContainer}>
                    <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.modalContent}>
                        <Text style={styles.modalHeader}>Edit Full Form</Text>
                        <ScrollView contentContainerStyle={styles.modalScrollContent}>
                            <View style={styles.formContainer}>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Full Form</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={topic}
                                        onChangeText={(text) => setTopic(text)}
                                        placeholder="Enter FullForm"
                                        placeholderTextColor="#A0A0A0"
                                    />
                                </View>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Short Form</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={description}
                                        onChangeText={(text) => setDescription(text)}
                                        placeholder="Enter ShortForm..."
                                        placeholderTextColor="#A0A0A0"
                                    />
                                </View>
                            </View>
                            <View style={styles.buttonContainer}>
                                <TouchableOpacity
                                    style={styles.button}
                                    onPress={() => {
                                        setEditModalVisible(false);
                                        setTopic('');
                                        setDescription('');
                                        setCurrentItem(null);
                                    }}
                                >
                                    <LinearGradient colors={['#FF6F61', '#FF3D00']} style={styles.buttonGradient}>
                                        <Text style={styles.buttonText}>Cancel</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.button}
                                    onPress={handleUpdate}
                                    disabled={isUpdating}
                                >
                                    <LinearGradient
                                        colors={isUpdating ? ['#555', '#555'] : ['#6B48FF', '#00DDEB']}
                                        style={styles.buttonGradient}
                                    >
                                        {isUpdating ? (
                                            <ActivityIndicator size="small" color="#FFFFFF" />
                                        ) : (
                                            <Text style={styles.buttonText}>Update</Text>
                                        )}
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </LinearGradient>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.primary,
    },

    searchBox: {
        width: SIZES.width * 0.9,
        height: SIZES.height * 0.06,
        backgroundColor: COLORS.primary2,
        marginVertical: SIZES.height * .01,
        alignSelf: 'center',
        borderRadius: 10,
        paddingHorizontal: SIZES.width * 0.04,
        borderColor: COLORS.gray10,
        borderWidth: 1,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 80,
    },
    emptyImage: {
        width: SIZES.width * 0.6,
        height: SIZES.width * 0.6,
        marginBottom: 16,
    },
    emptyText: {
        fontSize: SIZES.width * 0.05,
        color: COLORS.gray30,
        fontWeight: '500',
    },
    createButton: {
        position: 'absolute',
        bottom: SIZES.height * 0.01,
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
        borderBottomWidth: 1,
        borderBottomColor: COLORS.white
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
        marginBottom: SIZES.height * 0.02,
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
});

export default FullForm;