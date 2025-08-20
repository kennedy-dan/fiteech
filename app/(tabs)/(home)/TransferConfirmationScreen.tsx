import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { images } from '@/constants/images';
import { useRouter } from 'expo-router';

export default function TransferConfirmationScreen({  }) {
 const router = useRouter()
  // Transfer details - in a real app, these would come from props or context
  const transferDetails = {
    recipient: {
      name: 'Jonathan',
      id: '******6103',
      avatar: 'https://via.placeholder.com/100'
    },
    card: {
      type: 'Debit Card',
      network: 'Master Card',
      last4: '1234',
      color: 'bg-blue-500'
    },
    amount: 250.00,
    fee: 0.00
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      
      {/* Header */}
      <View className="flex-row items-center px-4 pt-4">
        <TouchableOpacity className="p-2">
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold flex-1 text-center font-poppins">Confirmation</Text>
        <TouchableOpacity className="w-8 h-8 rounded-full bg-red-100 items-center justify-center">
          <Text className="text-xs text-red-500 font-bold">2</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-7">
        {/* Recipient Section */}
        <View className="mt-6">
          <Text className="font-[600] text-[16px] mb-2 font-poppins">Recipient</Text>
          <View    style={{
        shadowColor: "blue",
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 98,
      }} className="flex-row rounded-lg items-center justify-between bg-white py-7 px-3">
            <View className="flex-row items-center">
              <Image 
                source={images.profilepay} 
                className="w-10 h-10 rounded-full"
              />
              <View className="ml-3">
                <Text className="font-medium text-[14px] font-poppins">{transferDetails.recipient.name}</Text>
                <Text className="text-gray-500 text-[13px] font-poppins text-sm">{transferDetails.recipient.id}</Text>
              </View>
            </View>
            <TouchableOpacity>
              <Ionicons name="pencil" size={18} color="#888" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Card Section */}
        <View className="mt-9">
          <Text className="font-[600] text-[17px] mb-2 font-poppins">Card</Text>
          <TouchableOpacity style={{
        shadowColor: "blue",
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 98,
      }} className="flex-row items-center justify-between bg-white py-7 px-3 rounded-lg">
            <View className="flex-row items-center">
              <View className={`w-12 h-8 ${transferDetails.card.color} rounded-md flex items-center justify-center`}>
                <Ionicons name="card" size={16} color="white" />
              </View>
              <View className="ml-3">
                <Text className="font-semibold text-[14px] font-poppins">{transferDetails.card.type}</Text>
                <Text className="text-gray-500 text-sm font-poppins">{transferDetails.card.network}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#888" />
          </TouchableOpacity>
        </View>

        {/* Transfer Details Section */}
        <View className="mt-9">
          <Text className="font-[600] text-[17px] mb-2 font-poppins">Transfer Details</Text>
          <View className="bg-gray-100 rounded-xl p-4">
            <View className="flex-row justify-between py-3">
              <Text className="text-gray-500 text-[14px] font-poppins">Transfer Amount</Text>
              <Text className="font-semibold font-poppins">${transferDetails.amount.toFixed(2)} USD</Text>
            </View>
            
            <View className="flex-row justify-between border-t border-gray-200 py-7">
              <Text className="text-gray-500 font-poppins">Transfer Fee</Text>
              <Text className="font-semibold font-poppins">${transferDetails.fee.toFixed(2)} USD</Text>
            </View>
            
            <View className="flex-row justify-between py-3 border-t border-gray-200">
              <Text className="text-gray-500 font-poppins">Total</Text>
              <Text className="font-semibold font-poppins">${(transferDetails.amount + transferDetails.fee).toFixed(2)} USD</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Continue Button */}
      <View className="px-7 pb-8">
        <TouchableOpacity 
          className="bg-blue-500 rounded-xl py-7 items-center"
          onPress={() => {
           router.push("/(tabs)/(home)/TransferSure");
         }}
        >
          <Text className="text-white text-[17px] font-semibold font-poppins">Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}