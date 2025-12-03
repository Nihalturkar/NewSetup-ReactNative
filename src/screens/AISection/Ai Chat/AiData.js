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
import { useCreateAiDataMutation, useDeleteAiDataMutation, useGetCatDataQuery, useKnowledgeBaseUpdateMutation, useUpdateAiDataMutation } from '../../../redux/Slices/aiApiSlice';
import { COLORS, images, SIZES } from '../../../constants';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

const AiData = ({ navigation, route }) => {
    const name = (route?.params?.name || '').toLowerCase();
    const { data: catData, isLoading, isError, error, refetch } = useGetCatDataQuery(name);
    const [createData, { isLoading: isCreating, isError: createError, isSuccess: createSuccess }] = useCreateAiDataMutation();
    const [updateData, { isLoading: isUpdating, isError: updateError, isSuccess: updateSuccess }] = useUpdateAiDataMutation();
    const [deleteData, { isLoading: isDeleting, isError: deleteError, isSuccess: deleteSuccess }] = useDeleteAiDataMutation();
    const [knowledgeBase] = useKnowledgeBaseUpdateMutation();
    const [submitting, setSubmitting] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [topic, setTopic] = useState('');
    const [description, setDescription] = useState('');
    const [currentItem, setCurrentItem] = useState(null);
    navigation.setOptions({
        headerTitle: `${route?.params?.support} > ${route?.params?.name}`,
        headerTitleAlign: 'start',
    });


    const [refreshing, setRefreshing] = useState(false);

    const handleEdit = (item) => {
        setCurrentItem(item);
        setTopic(item?.topic);
        setDescription(item.description);
        setEditModalVisible(true);
    };

    const handleUpdate = async () => {
        if (!currentItem) return;
        setSubmitting(true);
        try {
            const data = { topic: topic, description: description };
            const res = await updateData({ data, name, id: currentItem.id }).unwrap();
            if (res?.success) {
                ToastAndroid.show('Data updated successfully', ToastAndroid.SHORT);
                setEditModalVisible(false);
                setTopic('');
                setDescription('');
                refetch()
                setCurrentItem(null);
                await knowledgeBase({ name }).unwrap();
            }
        } catch (err) {
            ToastAndroid.show('Failed to update data', ToastAndroid.SHORT);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = (item) => {
        Alert.alert('Delete', `Are you sure you want to delete "${item.topic}"?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    try {
                        const res = await deleteData({ name, id: item.id }).unwrap();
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
        setSubmitting(true);
        try {
            const data = { topic: topic, description: description };
            const res = await createData({ data, name }).unwrap();
            if (res?.success) {
                ToastAndroid.show('Data created successfully', ToastAndroid.SHORT);
                setModalVisible(false);
                setTopic('');
                refetch();
                setDescription('');
                await knowledgeBase({ name }).unwrap();
            }
        } catch (err) {
            ToastAndroid.show('Failed to create data', ToastAndroid.SHORT);
            setSubmitting(false);
        } finally {
            setSubmitting(false);
        }
    };

    const renderItem = ({ item, index }) => (
        <TouchableOpacity style={styles.card} activeOpacity={.9} onPress={() => navigation.navigate('AiQuestionAnswer', { item: item })}>
            <Text style={styles.topic}>{item?.topic}</Text>
            <Text style={styles.description}>{item?.description ? item?.description?.length > 200 ? item?.description.substring(0, 200) + '...' : item?.description : item?.description}</Text>
            <View style={styles.actions}>
                <TouchableOpacity style={styles.editBtn} onPress={() => handleEdit(item)}>
                    <Ionicons name="pencil" size={SIZES.width * 0.05} color={COLORS.white} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item)}>
                    <Ionicons name="trash" size={SIZES.width * 0.05} color={COLORS.white} />
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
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
                <View style={{ height: SIZES.height * .8 }}>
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
            {catData?.data?.length > 0 &&
                <TouchableOpacity style={[styles.createButton, { bottom: SIZES.height * .08 }]} onPress={() => navigation.navigate('TestData',{item:route?.params?.name})}>
                    <LinearGradient colors={['#6B48FF', '#00DDEB']} style={[styles.buttonGradient]}>
                        <Text style={styles.buttonText}>Test Data</Text>
                    </LinearGradient>
                </TouchableOpacity>
            }

            {/* Create Data Modal */}
            <Modal animationType="fade" visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
                <View style={styles.modalContainer}>
                    <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.modalContent}>
                        <Text style={styles.modalHeader}>Create Data inside {name}</Text>
                        <ScrollView contentContainerStyle={styles.modalScrollContent}>
                            <View style={styles.formContainer}>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Topic</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={topic}
                                        onChangeText={(text) => setTopic(text)}
                                        placeholder="Enter Topic"
                                        placeholderTextColor="#A0A0A0"
                                    />
                                </View>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Description</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={description}
                                        onChangeText={(text) => setDescription(text)}
                                        placeholder="Enter Description..."
                                        placeholderTextColor="#A0A0A0"
                                        numberOfLines={4}
                                        multiline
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

            {/* Edit Data Modal */}
            <Modal animationType="fade" visible={editModalVisible} onRequestClose={() => setEditModalVisible(false)}>
                <View style={styles.modalContainer}>
                    <LinearGradient colors={['#1A1A2E', '#16213E']} style={styles.modalContent}>
                        <Text style={styles.modalHeader}>Edit Topic & Description</Text>
                        <ScrollView contentContainerStyle={styles.modalScrollContent}>
                            <View style={styles.formContainer}>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Topic</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={topic}
                                        onChangeText={(text) => setTopic(text)}
                                        placeholder="Enter Topic"
                                        placeholderTextColor="#A0A0A0"
                                    />
                                </View>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Description</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={description}
                                        onChangeText={(text) => setDescription(text)}
                                        placeholder="Enter Description..."
                                        placeholderTextColor="#A0A0A0"
                                        numberOfLines={4}
                                        multiline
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
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 1, height: 2 },
        shadowRadius: 4,
    },
    topic: {
        fontSize: SIZES.width * 0.045,
        fontWeight: '700',
        color: COLORS.primary,
        marginBottom: 6,
    },
    description: {
        fontSize: SIZES.width * 0.038,
        color: COLORS.gray50,
        marginBottom: 8,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
    },
    editBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 6,
        gap: 6,
    },
    deleteBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.red,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 6,
        gap: 6,
    },
    emptyContainer: {
        flex:1,
        height:SIZES.height,
        alignItems: 'center',
        justifyContent:'center',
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

export default AiData;