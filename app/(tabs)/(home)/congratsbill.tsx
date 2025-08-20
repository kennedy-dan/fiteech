import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  SafeAreaView, 
  Image,
  Modal,
  Animated,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import { images } from '@/constants/images';

const Congratsbill = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [slideAnim] = useState(new Animated.Value(Dimensions.get('window').height));

  const showModal = () => {
    setModalVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true
    }).start();
  };

  const hideModal = () => {
    Animated.timing(slideAnim, {
      toValue: Dimensions.get('window').height,
      duration: 300,
      useNativeDriver: true
    }).start(() => setModalVisible(false));
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center px-6 pt-4">
        <TouchableOpacity className="p-2">
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text className="text-lg font-semibold flex-1 text-center font-poppins">Confirmation</Text>
        <TouchableOpacity className="w-8 h-8 rounded-full bg-red-100 items-center justify-center">
          <Text className="text-xs text-red-500 font-bold">2</Text>
        </TouchableOpacity>
      </View>
      
      {/* Main Content */}
      <View className="flex-1 px-6 items-center">
        {/* Confirmation Question */}
        <Text className="text-blue-600 text-2xl font-bold mt-8 tracking-[1px] font-poppins">Transfer Successful!</Text>
        <Text className="text-gray-500 text-center tracking-wider mt-2 font-poppins">
          Your money has been transferred successfully
        </Text>
        <View className="flex-1 justify-center">
          <Image source={images.congratsbill} />
        </View>
      </View>
      
      {/* View Receipt Button */}
      <View className="px-10 pb-8">
        <TouchableOpacity 
          className="bg-blue-600 rounded-xl py-6 items-center"
          onPress={showModal}
        >
          <Text className="text-white font-semibold">View Receipt</Text>
        </TouchableOpacity>
      </View>

      {/* Receipt Modal */}
      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="none"
        onRequestClose={hideModal}
      >
        <TouchableOpacity 
          activeOpacity={1} 
          style={{flex: 1, backgroundColor: 'rgba(0,0,0,0.5)'}}
          onPress={hideModal}
        >
          <Animated.View 
            className="bg-white rounded-t-3xl absolute bottom-0 left-0 right-0"
            style={{
              transform: [{ translateY: slideAnim }],
              height: '50%',
            }}
          >
            <View className="w-16 h-1 bg-gray-300 rounded-full self-center mt-3"></View>
            
            <View className="px-10 py-4">
              
              {/* User profile section */}
              <View className="items-center mb-6 ">
                <View className="w-12 h-12 rounded-full bg-gray-100 mb-2">
                  <Image 
                    source={images.profilepay}
                    resizeMode="cover" 
                    className="w-16 h-16 rounded-full"
                  />
                </View>
                <Text className="text-[18px] font-poppins mt-6 font-medium">Jonathan</Text>
                <Text className="text-xs font-poppins text-gray-500">@jonathan001</Text>
              </View>
              
              {/* Transaction Status */}
              <View className="bg-green-50 px-4 py-2 rounded-lg items-center mb-6">
                <Text className="text-green-500 font-medium font-poppins">Transaction Status: Sent</Text>
              </View>
              
              {/* Amount */}
              <View className="items-center mb-6">
                <Text className="text-3xl font-semibold"><Text className="text-3xl text-gray-500 font-normal">$</Text>250.00</Text>
                {/* <Text className="text-gray-500">USD</Text> */}
              </View>
              
              {/* Transaction details */}
              <View className=" pt-4">
                <View className="flex-row  justify-between py-2">
                  <Text className="text-gray-500">Card Type</Text>
                  <Text className="font-medium">Debit Card</Text>
                </View>
                          <View
                      style={{
                        borderBottomColor: '#ccc',
                        borderBottomWidth: 1,
                        marginVertical: 10,
                      }}
                    />
                <View className="flex-row  justify-between py-2">
                  <Text className="text-gray-500">Transfer Fee</Text>
                  <Text className="font-medium">$0.00 USD</Text>
                </View>
              </View>
            </View>
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

export default Congratsbill;