import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { images } from "@/constants/images";

export default function TransferSure() {
  // Bill details - in a real app, these would come from props or context
  const router = useRouter();
  const billDetails = {
    type: "Electricity Bill",
    customerName: "David John",
    status: "Unpaid",
    amount: 350.0,
    billNumber: "12569874564",
    dueDate: "March 23, 2021",
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-6 pt-4">
        <TouchableOpacity className="p-2">
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold flex-1 text-center font-poppins">
          Confirmation
        </Text>
        <TouchableOpacity className="w-8 h-8 rounded-full bg-red-100 items-center justify-center">
          <Text className="text-xs text-red-500 font-bold">2</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View className="flex-1 px-6 items-center">
        {/* Confirmation Question */}
        <Text className="text-blue-600 text-2xl font-bold mt-8 tracking-[1px] font-poppins">
          Are you sure?
        </Text>
        <Text className="text-gray-500 text-center tracking-wider mt-2 font-poppins">
          We care about your privacy. please make sure that you want to transfer
          money.
        </Text>

        {/* Bill Card */}
        <View className="bg-gray-100 rounded-xl w-full mt-20 p-6">
          {/* Bill Icon */}
          <View className="items-center mb-4 -mt-12">
            <View className="bg-black rounded-full w-16 h-16 items-center justify-center">
              <Image source={images.profilepay} className="w-full h-full rounded-full"   />
            </View>
          </View>

          {/* Bill Title */}
          <Text className="text-center font-bold text-lg tracking-wider font-poppins ">
            {billDetails.type}
          </Text>
          <Text className="text-center text-gray-500 mb-4 font-poppins">
            {billDetails.customerName}
          </Text>

          {/* Status Badge */}
          <View className="bg-red-100  py-3 px-6 mx-auto mb-6">
            <Text className="text-red-400 text-sm font-poppins">
              Transaction Status: {billDetails.status}
            </Text>
          </View>

          {/* Amount */}
          <View className="items-center mb-4">
            <Text className="text-3xl font-bold font-poppins">
              ${billDetails.amount.toFixed(2)}
              <Text className="text-sm text-gray-500">USD</Text>
            </Text>
          </View>

          {/* Bill Details */}
          <View className="flex-row justify-between mb-4 mt-8">
            <Text className="text-gray-500">Bill Number</Text>
            <Text className="font-medium">{billDetails.billNumber}</Text>
          </View>
          <View
            style={{
              borderBottomColor: "#ccc",
              borderBottomWidth: 1,
              marginVertical: 10,
            }}
          />
          <View className="flex-row justify-between mt-4">
            <Text className="text-gray-500">Due Date</Text>
            <Text className="font-medium">{billDetails.dueDate}</Text>
          </View>
        </View>
      </View>

      {/* Pay Now Button */}
      <View className="px-10  pb-8">
        <TouchableOpacity
          onPress={() => {
            router.push("/(tabs)/(home)/congratsbill");
          }}
          className="bg-blue-600 rounded-xl py-8 items-center"
        >
          <Text className="text-white font-semibold">Pay Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
