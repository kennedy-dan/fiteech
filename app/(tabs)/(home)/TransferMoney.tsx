import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Image,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Animated,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { images } from "@/constants/images";
import { useRouter } from "expo-router";

export default function MoneyTransferScreen() {
  const [name, setName] = useState("");
  const router = useRouter();
  const [accountNumber, setAccountNumber] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [purpose, setPurpose] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [amount, setAmount] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [slideAnim] = useState(
    new Animated.Value(Dimensions.get("window").height)
  );
  // Recent transfers data
  const recentTransfers = [
    {
      id: "1",
      name: "Dr. Kumar",
      amount: 40.0,
      avatar: "https://via.placeholder.com/100",
    },
    {
      id: "2",
      name: "Jonathan",
      amount: 40.0,
      avatar: "https://via.placeholder.com/100",
    },
    {
      id: "3",
      name: "Will Harper",
      amount: 40.0,
      avatar: "https://via.placeholder.com/100",
    },
    {
      id: "4",
      name: "Sarah",
      amount: 50.0,
      avatar: "https://via.placeholder.com/100",
    },
  ];

  // Recent transfer item component
  type RecentTransfer = {
    id: string;
    name: string;
    amount: number;
    avatar: string;
  };

  const RecentTransferItem = ({ item }: { item: RecentTransfer }) => (
    <TouchableOpacity
      style={{
        shadowColor: "blue",
        shadowOffset: { width: 5, height: 10 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 2,
      }}
      className="items-center mr-4 bg-white rounded-md w-[120px] p-4 h-[130px]"
    >
      <View className="w-14 h-14 rounded-full overflow-hidden border border-gray-200">
        <Image source={images.profilepay} className="w-full h-full" />
      </View>
      <Text className="text-base text-gray-500 mt-1 text-center font-poppins">
        {item.name}
      </Text>
      <Text className="text-base font-medium font-poppins">
        $ {item.amount.toFixed(2)}
      </Text>
    </TouchableOpacity>
  );

  const handleChangeText = (text: string) => {
    // Remove non-numeric characters except decimal point
    const cleanedText = text.replace(/[^0-9.]/g, "");
    setAmount(cleanedText);
  };

  const showModal = () => {
    setModalVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const hideModal = () => {
    Animated.timing(slideAnim, {
      toValue: Dimensions.get("window").height,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setModalVisible(false));
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />

      {/* Header */}
      <View className="flex-row items-center px-6 pt-4">
        <TouchableOpacity className="p-2">
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold flex-1 font-poppins text-center">
          Money Transfer
        </Text>
        <TouchableOpacity className="w-8 h-8 rounded-full bg-red-100 items-center justify-center">
          <Text className="text-xs text-red-500 font-bold">2</Text>
        </TouchableOpacity>
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
        keyboardVerticalOffset={0} // Adjust based on your header height
      >
        <ScrollView className="flex-1 px-8">
          {/* Search Input */}
          <View className="mt-4 mb-6">
            <View className="flex-row items-center bg-gray-100 rounded-xl px-3 py-4">
              <Ionicons name="search" size={20} color="gray" />
              <TextInput
                placeholder="Search"
                placeholderTextColor="gray"
                className="flex-1 ml-2 text-gray-800 font-poppins"
              />
            </View>
          </View>

          {/* Recent Transfers */}
          <View className="mb-6 h-[190px]">
            <Text className="font-medium mb-3 font-poppins">
              Recent transfers
            </Text>

            <FlatList
              data={recentTransfers}
              renderItem={({ item }) => <RecentTransferItem item={item} />}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              className=""
            />
          </View>

          {/* Make New Transfer */}
          <View className="mb-6">
            <Text className="font-medium mb-3 font-poppins">
              Make new transfer
            </Text>

            {/* Name Input */}
            <View className="bg-gray-100 rounded-xl px-4 py-6 mb-5">
              <TextInput
                placeholder="Name"
                value={name}
                placeholderTextColor="gray"
                onChangeText={setName}
                className="text-gray-800 font-poppins"
              />
            </View>

            <View className="border border-blue-300 rounded-xl px-4 py-6 mb-5 flex-row items-center">
              {/* <Text className="text-blue-500  text-lg font-medium">$</Text> */}
              <TextInput
                className="flex-1 text-lg text-blue-500 ml-1 font-poppins"
                value={amount}
                placeholderTextColor="gray"
                onChangeText={handleChangeText}
                keyboardType="numeric"
                placeholder="Enter amount"
              />
            </View>

            {/* Account Number Input */}
            <View className="bg-gray-100 rounded-xl px-4 py-6 mb-5">
              <TextInput
                placeholder="Enter Account Number"
                value={accountNumber}
                onChangeText={setAccountNumber}
                keyboardType="numeric"
                className="text-gray-800 font-poppins"
                placeholderTextColor="gray"
              />
            </View>

            {/* Mobile Number Input */}
            <View className="border border-gray-300 rounded-xl px-4 py-6 mb-5">
              <TextInput
                placeholder="Reciever's Mobile Number"
                value={mobileNumber}
                onChangeText={setMobileNumber}
                keyboardType="phone-pad"
                className="text-gray-800 font-poppins"
                placeholderTextColor="gray"
              />
            </View>

            {/* Purpose Input */}
            <View className="bg-gray-100 rounded-xl px-4 py-6 mb-5">
              <TextInput
                placeholder="Purpose of payment (Optional)"
                value={purpose}
                onChangeText={setPurpose}
                className="text-gray-800 font-poppins"
                placeholderTextColor="gray"
              />
            </View>

            {/* Password Input */}
            <View className="bg-gray-100 rounded-xl px-4 py-6 mb-6 flex-row items-center">
              <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                className="flex-1 text-gray-800 font-poppins"
                placeholderTextColor="gray"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                className="mr-2"
              >
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color="gray"
                />
              </TouchableOpacity>
              <TouchableOpacity>
                <Ionicons name="finger-print" size={20} color="gray" />
              </TouchableOpacity>
            </View>

            {/* Continue Button */}
            <TouchableOpacity
              onPress={() => {
                router.push("/(tabs)/(home)/TransferConfirmationScreen");
              }}
              className="bg-blue-500 rounded-xl py-6 items-center mb-6"
            >
              <Text className="text-white font-semibold">Continue</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
