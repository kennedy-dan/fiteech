import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { images } from '@/constants/images';

export default function InsuranceScreen({  }) {
  // Insurance products data
  const insuranceProducts = [
    {
      id: 'family',
      title: 'Family Insurance',
      description: 'Family plans cover for 4 or more members',
      image: images.famInsure, // This would be your actual image path
      cashback: '20%'
    },
    {
      id: 'house',
      title: 'House Insurance',
      description: 'Family plans cover for 4 or more members',
      image: images.houseInsure, // This would be your actual image path
      cashback: '10%'
    },
    {
      id: 'health',
      title: 'Health Insurance',
      description: 'Family plans cover for 4 or more members',
      image: images.healthInsure, // This would be your actual image path
      cashback: '10%'
    }
  ];

  // Insurance card component
  interface InsuranceProduct {
    id: string;
    title: string;
    description: string;
    image: any; // Replace 'any' with the appropriate type for your image if known
    cashback: string;
  }

  const InsuranceCard = ({ item }: { item: InsuranceProduct }) => (
    <View className="mb-4 bg-white rounded-xl overflow-hidden">
      {/* Insurance Image */}
      <Image 
        source={item.image} 
        className="w-full h-48"
        style={{ resizeMode: 'cover' }}
      />
      
      {/* Insurance Details */}
      <View className="p-4">
        {/* Title and Description */}
        <Text className="font-medium text-lg font-poppins">{item.title}</Text>
        <Text className="text-gray-500 text-sm mb-3 font-poppins">{item.description}</Text>
        
        {/* Action Row */}
        <View className="flex-row justify-between items-center">
          <Text className="text-gray-700 font-medium font-poppins">Get {item.cashback} Cashback</Text>
          <TouchableOpacity className="bg-blue-500 px-4 py-2 rounded-lg">
            <Text className="text-white font-medium font-poppins">Create Plan</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <StatusBar style="dark" />
      
      {/* Header */}
      <View className="flex-row items-center px-4 pt-4 pb-2 bg-white">
        <TouchableOpacity className="p-2">
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold flex-1 font-poppins text-center">Insurance</Text>
        <TouchableOpacity className="w-8 h-8 rounded-full bg-red-100 items-center justify-center">
          <Text className="text-xs text-red-500 font-bold font-poppins">2</Text>
        </TouchableOpacity>
      </View>

      {/* Insurance Products List */}
      <ScrollView className="flex-1 px-4 pt-4">
        {insuranceProducts.map(item => (
          <InsuranceCard key={item.id} item={item} />
        ))}
        {/* Extra padding at bottom for scrolling */}
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
}