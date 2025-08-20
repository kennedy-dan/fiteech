import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { images } from "@/constants/images";
import { useRouter } from 'expo-router';

const Welcome = () => {
  const router = useRouter();
  return (
    <View className='flex-1 bg-[#23303B] p relative'>
      <Image source={images.cardGroup} />
<View className='absolute px-5 top-[60%]' >
      <Text className='font-poppins  px-5  text-[35px] text-white'>
        Manage Your{'\n'}Payments with{'\n'}
        <Text className='text-[#456EFE]'>mobile banking</Text>
      </Text>
      <Text className='text-[#8E949A] mt-3 text-[17px] px-5 ' >A convenient way to manage your money securely from mobile device.</Text>
      </View>

      {/* Position the button at the bottom-right */}
      <View className=' absolute top-[85%] '>
        <View className='flex-row w-full justify-end pr-5' >
        <TouchableOpacity
                onPress={() => router.push('/login')}

        className='bg-[#4F5962] h-[60px] w-[120px] rounded-md flex items-center justify-center'>
          <Text className='text-white text-[20px] font-poppins font-semibold'>Skip</Text>
        </TouchableOpacity>
        </View>
     
      </View>
    </View>
  );
}

export default Welcome;
