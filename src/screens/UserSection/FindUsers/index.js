import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Dimensions,
  Linking,
  Modal,
  ScrollView,
} from "react-native";
import { styles } from "./styles";
import { COLORS, images } from "../../../constants";
import { useSearchUserDetailQuery } from "../../../redux/Slices/DashBoardSlice";
import { http2 } from "../../../services/rtkApi";

// Heroicons
import {
  PhoneIcon,
  EnvelopeIcon,
  UserIcon,
  MapPinIcon,
  CheckCircleIcon,
  XMarkIcon,
  CurrencyRupeeIcon,
} from "react-native-heroicons/solid";
import { formattedDate3} from "../../../utils/date";

const { width } = Dimensions.get("window");

const FindUsers = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [searchField, setSearchField] = useState("name");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timeout);
  }, [search]);

  const searchData = [
    { label: "Name", value: "name" },
    { label: "Mobile", value: "mobile" },
    { label: "Email", value: "email" },
  ];

  const getSearchPlaceholder = () => {
    switch (searchField) {
      case "mobile": return "Search Mobile";
      case "email": return "Search Email";
      default: return "Search Name";
    }
  };

  console.log("selected",selectedUser)

  const { data: userData, isLoading } = useSearchUserDetailQuery(
    debouncedSearch ? { field: searchField, value: debouncedSearch } : {},
    { skip: !debouncedSearch }
  );

  // Render each user card
  const renderUser = ({ item }) => (
    <TouchableOpacity
      style={styles.userCard}
      onPress={() => setSelectedUser(item)}
      activeOpacity={.9}
    >
      <Image
        source={item.image ? { uri: http2 + item.image } : images.users}
        style={styles.userImage}
      />

      <View style={{ flex: 1 }}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userInfo}>{item.mobile}</Text>
        <Text style={[styles.userInfo, { fontSize: 12, color: COLORS.gray50 }]}>
          {item.email}
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.statusBadge, { backgroundColor: COLORS.green, marginRight: 6 }]}
        onPress={() => Linking.openURL(`tel:${item.mobile}`)}
      >
        <PhoneIcon color={COLORS.white} size={15} />
      </TouchableOpacity>

      <Text
        style={[
          styles.statusBadge,
          { backgroundColor: item.status === "ACTIVE" ? COLORS.green : COLORS.red },
        ]}
      >
        {item.status}
      </Text>
    </TouchableOpacity>
  );

  // Modal with full user details
  const renderUserModal = () => (
    <Modal
      visible={!!selectedUser}
      animationType="slide"
      transparent
      onRequestClose={() => setSelectedUser(null)}
    >
      <View style={styles.modalBg}>
        <View style={styles.modalBox}>
          {/* Close button */}
          <TouchableOpacity style={styles.modalClose} onPress={() => setSelectedUser(null)}>
            <XMarkIcon size={26} color={COLORS.grayDark} />
          </TouchableOpacity>

          <ScrollView contentContainerStyle={{ alignItems: "center", paddingBottom: 30 }}>
            {/* Profile Image */}
            <Image
              source={selectedUser?.image ? { uri: http2 + selectedUser.image } : images.users}
              style={styles.modalUserImage}
            />
            <Text style={styles.modalUserName}>{selectedUser?.name}</Text>

            {/* Info rows */}
            <View style={styles.modalRow}>
              <PhoneIcon size={20} color={COLORS.primary} />
              <Text style={styles.modalRowText}>{selectedUser?.mobile}</Text>
            </View>

            <View style={styles.modalRow}>
              <EnvelopeIcon size={20} color={COLORS.primary} />
              <Text style={styles.modalRowText}>{selectedUser?.email || "N/A"}</Text>
            </View>

            <View style={styles.modalRow}>
              <MapPinIcon size={20} color={COLORS.primary} />
              <Text style={styles.modalRowText}>
                {selectedUser?.countryName} ({selectedUser?.countryCode})
              </Text>
            </View>

            <View style={styles.modalRow}>
              <CheckCircleIcon
                size={20}
                color={selectedUser?.isVerify ? COLORS.green : COLORS.gray}
              />
              <Text style={styles.modalRowText}>
                {selectedUser?.isVerify ? "Verified" : "Not Verified"}
              </Text>
            </View>

            <View style={styles.modalRow}>
              <CurrencyRupeeIcon size={20} color={COLORS.primary} />
              <Text style={styles.modalRowText}>Wallet: ₹{selectedUser?.walletBalance}</Text>
            </View>

            {/* Other fields */}
            <Text style={styles.modalDetail}>App Version: {selectedUser?.appVersion || "N/A"}</Text>
            <Text style={styles.modalDetail}>Device: {selectedUser?.deviceName || "N/A"}</Text>
            <Text style={styles.modalDetail}>UPI ID: {selectedUser?.upiId || "N/A"}</Text>
            <Text style={styles.modalDetail}>
              Created: {formattedDate3(selectedUser?.createdAt)}
            </Text>
            <Text style={styles.modalDetail}>Role ID: {selectedUser?.roleId}</Text>
            <Text style={styles.modalDetail}>Chat Permission: {selectedUser?.isChatPermission ? "Granted":"Not Granted"}</Text>
            <Text style={styles.modalDetail}>FaceAvailable: {selectedUser?.isFaceAuthExist ? "Available":"Not AvaiLable"}</Text>
            <Text style={styles.modalDetail}>Four Digit: {selectedUser?.fourDigits}</Text>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Search tabs */}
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
              setSearch("");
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

      {/* Search Box */}
      <TextInput
        style={styles.searchBox}
        placeholder={getSearchPlaceholder()}
        placeholderTextColor={COLORS.gray10}
        value={search}
        onChangeText={setSearch}
      />

      {/* Before searching */}
      {!debouncedSearch ? (
        <View style={styles.emptyState}>
          <Image
            source={images?.searchUser}
            style={styles.emptyImage}
            resizeMode="contain"
          />
          <Text style={styles.emptyText}>Search for users by name, mobile, or email</Text>
        </View>
      ) : isLoading ? (
        <Text style={{ textAlign: "center", marginTop: 20 }}>Loading...</Text>
      ) : (
        <>
          {/* Counts */}
          {userData?.count && (
            <View style={styles.countBox}>
              <Text style={styles.countText}>Total: {userData.count.totalUser}</Text>
              <Text style={styles.countText}>Active: {userData.count.activeUser}</Text>
              <Text style={styles.countText}>Banned: {userData.count.bannedUser}</Text>
              <Text style={styles.countText}>Filtered: {userData.count.filterUserCount}</Text>
            </View>
          )}

          {/* List */}
          <FlatList
            data={userData?.data || []}
            keyExtractor={(item) => item._id}
            renderItem={renderUser}
            contentContainerStyle={{ paddingBottom: 50 }}
            ListEmptyComponent={<Text>No User Found</Text>}
          />
        </>
      )}

      {selectedUser && renderUserModal()}
    </SafeAreaView>
  );
};

export default FindUsers;
