import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import FontAwesome from "@expo/vector-icons/FontAwesome";
 import { useRouter } from "expo-router";

export default function BillPaymentScreen() {
  const router = useRouter()

  const [selectedBill, setSelectedBill] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState('');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const bills = [
    { id: 'internet', name: 'Internet Bill', color: 'bg-teal-100', iconName: 'wifi', iconColor: 'text-teal-500' },
    { id: 'electricity', name: 'Electricity Bill', color: 'bg-red-100', iconName: 'flash', iconColor: 'text-red-500' },
    { id: 'water', name: 'Water Bill', color: 'bg-blue-100', iconName: 'water', iconColor: 'text-blue-500' },
    { id: 'other', name: 'Other', color: 'bg-gray-100', iconName: 'grid', iconColor: 'text-gray-500' },
  ];

  interface Bill {
    id: string;
    name: string;
    color: string;
    iconName: string;
    iconColor: string;
  }

  const BillItem = ({ item }: { item: Bill }) => (
    <TouchableOpacity 
      className={`flex-row items-center p-4 mx-6 my-2 rounded-xl ${item.color}`}
      onPress={() => setSelectedBill(item.id)}
    >
      <View className="w-8 h-11 rounded-md items-center justify-center bg-white">
        <Ionicons name={item.iconName as "wifi" | "flash" | "water" | "grid"} size={18} className={item.iconColor} />
      </View>
      <Text className="flex-1 ml-4 font-normal font-poppins ">{item.name}</Text>
      <View className="h-5 w-5 rounded-full border border-blue-500 items-center justify-center">
        {selectedBill === item.id && (
          <View className="h-3 w-3 rounded-full bg-blue-500" />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      
      {/* Header */}
      <View className="flex-row items-center px-6 pt-4">
        <TouchableOpacity className="p-2">
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-[20px] font-medium font-poppins flex-1 text-center">Pay Bill</Text>
        <TouchableOpacity className="w-8 h-8 rounded-full bg-red-100 items-center justify-center">
          <Text className="text-xs text-red-500 font-bold">2</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 mt-6">
        {/* Bill Selection */}
        <View className="mb-6">
          <Text className="px-6 mb-2 font-medium text-[17px] font-poppins ">Your Bills</Text>
          {bills.map((bill) => (
            <BillItem key={bill.id} item={bill} />
          ))}
        </View>

        {/* Form Fields */}
        <View className="px-6 mt-3">
          <Text className="mb-4 font-medium text-[17px] font-poppins ">Fill Details</Text>
          
          <View className="bg-gray-100 rounded-xl p-6 mb-3">
            <TextInput
              placeholder="Company Name"
              value={companyName}
              onChangeText={setCompanyName}
              className="text-gray-800"
            />
          </View>
          
          <View className="bg-gray-100 rounded-xl p-6 mb-3">
            <TextInput
              placeholder="Reference Number"
              value={referenceNumber}
              onChangeText={setReferenceNumber}
              className="text-gray-800"
            />
          </View>
          
          <View className="bg-gray-100 rounded-xl p-6 mb-6 flex-row items-center">
            <TextInput
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              className="flex-1 text-gray-800"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="mr-2">
              <Ionicons name={showPassword ? "eye-off" : "eye"} size={20} color="gray" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="finger-print" size={20} color="gray" />
            </TouchableOpacity>
          </View>
          
          {/* Next Button */}
          <TouchableOpacity onPress={() => {
                  router.push("/(tabs)/(home)/PayBillConfirm")

          }} className="bg-blue-500 rounded-xl py-6 items-center mb-6">
            <Text className="text-white font-semibold">Next</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}