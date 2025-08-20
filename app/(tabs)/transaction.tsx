import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Stop, Path, Circle } from 'react-native-svg';
import { LineChart } from 'react-native-chart-kit';
// import { CustomChartWithGradient } from '@/components/CustomChartWithGradient';

const CustomChartWithGradient = () => {
  const width = Dimensions.get('window').width - 32;
  const height = 140;
  
  // Data points for angular line chart (more square-shaped)
  const dataPoints = [
    { x: 0, y: 80 },
    { x: width * 0.2, y: 40 },
    { x: width * 0.35, y: 100 },
    { x: width * 0.5, y: 30 },
    { x: width * 0.65, y: 60 },
    { x: width * 0.8, y: 20 },
    { x: width, y: 40 },
  ];
  
  // Create path for the line
  const createLinePath = () => {
    return dataPoints.map((point, index) => 
      (index === 0 ? 'M' : 'L') + `${point.x} ${point.y}`
    ).join(' ');
  };
  
  // Create path for the gradient fill
  const createFillPath = () => {
    let path = dataPoints.map((point, index) => 
      (index === 0 ? 'M' : 'L') + `${point.x} ${point.y}`
    ).join(' ');
    
    // Complete the path to the bottom corners
    path += ` L${width} ${height} L0 ${height} Z`;
    return path;
  };
  
  // The highlighted point is the second one
  const highlightPoint = dataPoints[1];

  return (
    <View className="mt-4 mx-4">
      <Svg height={height} width={width}>
        <Defs>
          <LinearGradient id="fillGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
            <Stop offset="100%" stopColor="#6366f1" stopOpacity={0.05} />
          </LinearGradient>
        </Defs>
        
        {/* Gradient fill under the line */}
        <Path 
          d={createFillPath()} 
          fill="url(#fillGradient)" 
        />
        
        {/* The main line */}
        <Path 
          d={createLinePath()} 
          stroke="#6366f1" 
          strokeWidth={2}
          fill="transparent"
        />
        
        {/* Highlighted point with circle */}
        <Circle 
          cx={highlightPoint.x} 
          cy={highlightPoint.y} 
          r={6} 
          fill="white" 
          stroke="#6366f1" 
          strokeWidth={2}
        />
      </Svg>
      {/* <Text className="text-center text-gray-500 text-sm mt-2">Last 30 Days</Text> */}
    </View>
  );
};

// NativeWind uses the 'className' prop instead of 'style'

const FintechDashboard = () => {
  const [balance, setBalance] = useState(4228.76);
  
  // Chart data
  const chartData = {
    labels: ["Nov 10", "Nov 15", "Nov 20", "Nov 25", "Nov 30"],
    datasets: [
      {
        data: [4200, 3900, 4350, 4500, 4228],
        color: () => `rgba(99, 102, 241, 0.8)`, // Indigo color
        strokeWidth: 2
      }
    ],
  };

  // Transaction data
  const transactions = [
    { id: 1, name: 'Dropbox', time: '2 days ago', amount: 10.00, icon: 'dropbox' },
    { id: 2, name: 'Apple Pay', time: '3 days ago', amount: 8.50, icon: 'apple' },
    { id: 3, name: 'LinkedIn', time: '1 week ago', amount: 5.00, icon: 'linkedin' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="auto" />
      
      {/* Header */}
      <View className="flex-row justify-between items-center px-5 py-4">
        <View className="flex-row items-center">
          <Image 
            source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }} 
            className="w-8 h-8 rounded-full"
          />
        </View>
        <Text className="text-xl font-bold">Fintech</Text>
        <TouchableOpacity className="w-8 h-8 bg-gray-100 rounded-full items-center justify-center">
          <View className="w-2 h-2 bg-red-500 rounded-full absolute top-0 right-0" />
        </TouchableOpacity>
      </View>
      
      <ScrollView className="flex-1">
        {/* Balance Card */}
        <View className="px-5 py-2">
          <Text className="text-gray-500 text-center font-poppins text-sm">Available Balance</Text>
          <View className="flex-row w-full justify-center items-center">
            <Text className="text-3xl text-center  font-poppins font-semibold">${balance.toFixed(2)}</Text>
            <View className="ml-2 w-3 h-3 bg-red-500 rounded-full" />
          </View>
        </View>
        
        {/* Chart */}
        <View className="mt-2 px-2">
            <CustomChartWithGradient />
          <Text className="text-center text-gray-600 font-medium mt-1 font-poppins">Last 30 Days</Text>
        </View>
        
        {/* Money In/Out */}
        <View className="flex-row px-5 py-4 justify-between">
          <View className="bg-green-50 rounded-lg p-4 flex-1 mr-2">
            <View className="flex-row items-center">
              <Text className="text-green-600 font-medium font-poppins">Money In</Text>
              <Svg width="16" height="16" viewBox="0 0 24 24" className="ml-2">
                <Path d="M12 20V4M5 13L12 20L19 13" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
            <Text className="text-green-700 font-poppins font-bold text-lg mt-1">$271.00</Text>
          </View>
          
          <View className="bg-red-50 rounded-lg p-4 flex-1 ml-2">
            <View className="flex-row items-center">
              <Text className="text-red-600 font-medium font-poppins">Money Out</Text>
              <Svg width="16" height="16" viewBox="0 0 24 24" className="ml-2">
                <Path d="M12 4V20M19 11L12 4L5 11" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
            <Text className="text-red-700 font-bold text-lg mt-1 font-poppins">$150.00</Text>
            <View className="absolute top-3 right-3 h-3 w-1 bg-yellow-400 rounded" />
          </View>
        </View>
        
        {/* Recent Transactions */}
        <View className="px-5 pt-6">
          <Text className="text-lg font-semibold mb-2 font-poppins">Recent Transactions</Text>
          
          {transactions.map((transaction) => (
            <View key={transaction.id} className="flex-row items-center py-3 border-b border-gray-100">
              {/* App icon */}
              <View className="w-10 h-10 bg-blue-100 rounded-xl items-center justify-center">
                {transaction.icon === 'dropbox' && (
                  <Svg width="20" height="20" viewBox="0 0 24 24">
                    <Path d="M12 1L6 5L12 9L6 13L0 9L6 5L0 1L6 5M12 9L18 5L24 9L18 13L12 9M18 13L24 9L24 17L18 21L12 17L18 13M12 17L6 13L6 21L12 17" fill="#0061FF" />
                  </Svg>
                )}
                {transaction.icon === 'apple' && (
                  <Svg width="20" height="20" viewBox="0 0 24 24">
                    <Path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" fill="#000000" />
                  </Svg>
                )}
                {transaction.icon === 'linkedin' && (
                  <Svg width="20" height="20" viewBox="0 0 24 24">
                    <Path d="M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3H19M18.5,18.5V13.2A3.26,3.26 0 0,0 15.24,9.94C14.39,9.94 13.4,10.46 12.92,11.24V10.13H10.13V18.5H12.92V13.57C12.92,12.8 13.54,12.17 14.31,12.17A1.4,1.4 0 0,1 15.71,13.57V18.5H18.5M6.88,8.56A1.68,1.68 0 0,0 8.56,6.88C8.56,5.95 7.81,5.19 6.88,5.19A1.69,1.69 0 0,0 5.19,6.88C5.19,7.81 5.95,8.56 6.88,8.56M8.27,18.5V10.13H5.5V18.5H8.27Z" fill="#0077B5" />
                  </Svg>
                )}
              </View>
              
              {/* Transaction details */}
              <View className="flex-1 ml-3">
                <Text className="font-medium font-poppins">{transaction.name}</Text>
                <Text className="text-gray-500 text-xs font-poppins">{transaction.time}</Text>
              </View>
              
              {/* Transaction amount */}
              <Text className="font-medium">${transaction.amount.toFixed(2)}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default FintechDashboard;