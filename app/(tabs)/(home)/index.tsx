import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { images } from "@/constants/images";

import { useRouter } from "expo-router";
// Styled components with NativeWind

// Mock images for icons - in a real app, you'd import actual images or use an icon library

const Index = () => {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />

      {/* Header */}
      <View className="flex-row justify-between items-center px-4 py-3">
        <View className="w-10 h-10 rounded-full overflow-hidden">
          {/* <Image
            source={{ uri: mockIcons.profile }}
            className="w-full h-full"
          /> */}
        </View>
        <Text className="text-lg font-semibold text-gray-800">Fintech</Text>
        <View className="w-10 h-10 rounded-full bg-white justify-center items-center relative">
          <View className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-red-500" />
        </View>
      </View>

      <ScrollView className="flex-1">
        {/* Card Section */}
        {/* Card Section */}
        <View className="px-4 mt-2">
          <LinearGradient
            colors={["#2563eb", "#1d4ed8"]} // from-blue-600 to-blue-800
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              borderRadius: 10,
              paddingLeft: 26,
              paddingRight: 26,
              paddingTop: 16,
              paddingBottom: 16,
            }}
            className="rounded-xl "
          >
            <View className="flex-row justify-between items-center">
              <Text className="text-sm text-white opacity-90 font-poppins">
                Available Balance
              </Text>
              <Image source={images.sim} className="mt-5" />
            </View>

            <Text className="text-3xl font-bold font-poppins text-white mt-2 mb-4">
              $4,228.76
            </Text>

            <View className="mb-4">
              <Text className="text-base font-poppins text-white mb-1">
                •••• •••• •••• 6635
              </Text>
              <View className="flex-row">
                <Text className="text-xs font-poppins text-white opacity-80 mr-3">
                  Valid From 10/23
                </Text>
                <Text className="text-xs font-poppins text-white opacity-80">
                  Until Thru 10/28
                </Text>
              </View>
            </View>

            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-xs font-poppins text-white opacity-80">
                  Card Holder
                </Text>
                <Text className="text-sm font-semibold font-poppins text-white">
                  Will Jonas
                </Text>
              </View>
              <Image
                // source={{ uri: mockIcons.mastercard }}
                className="w-10 h-6"
              />
            </View>
          </LinearGradient>
        </View>

        {/* Quick Actions */}
        <View className="mt-6 px-4">
          <Text className="text-xl font-poppins font-semibold text-gray-800 mb-3">
            Quick Actions
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            // contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
            className="mt-2 h-[140px] "
          >
            <View
              style={{
                shadowColor: "blue",
                shadowOffset: { width: 20, height: 10 },
                shadowOpacity: 0.08,
                shadowRadius: 8,
                elevation: 2,
              }}
              className=" bg-white w-[128px] h-[123px] flex-row rounded-xl justify-center items-center "
            >
              <TouchableOpacity     onPress={() => {
                  router.push("/(tabs)/(home)/TransferMoney");
                }} className="items-center flex-1">
                <View className=" w-[54px] h-[53px] rounded-md bg-[#dcf3ed] justify-center items-center mb-2">
                  <Image
                    source={images.transfermoney}
                    // className="w-6 h-6"
                  />
                </View>
                <Text className="text-[13px] font-semibold font-poppins text-gray-800 text-center">
                  Money Transfer
                </Text>
              </TouchableOpacity>
            </View>

            <View
              style={{
                shadowColor: "blue",
                shadowOffset: { width: 20, height: 10 },
                shadowOpacity: 0.08,
                shadowRadius: 8,
                elevation: 2,
              }}
              className=" bg-white w-[128px] mx-6 h-[123px] flex-row rounded-xl justify-center items-center "
            >
              <TouchableOpacity
                onPress={() => {
                  router.push("/(tabs)/(home)/PayBills");
                }}
                className="items-center flex-1"
              >
                <View className="w-[54px] h-[53px] rounded-md bg-[#d9dfee] justify-center items-center mb-2">
                  <Image
                    source={images.paybills}
                    // className="w-6 h-6"
                  />
                </View>
                <Text className="text-[13px]  font-semibold font-poppins text-gray-800 text-center">
                  Pay Bills
                </Text>
              </TouchableOpacity>
            </View>

            <View
              style={{
                shadowColor: "blue",
                shadowOffset: { width: 20, height: 10 },
                shadowOpacity: 0.08,
                shadowRadius: 8,
                elevation: 2,
              }}
              className=" bg-white w-[128px] h-[123px] flex-row rounded-xl justify-center items-center "
            >
              <TouchableOpacity className="items-center flex-1">
                <View className=" w-[54px] h-[53px] rounded-md bg-[#cecfcf] justify-center items-center mb-2">
                  <Image
                    source={images.btb}
                    // className="w-6 h-6"
                  />
                </View>
                <Text className="text-[13px]  font-semibold font-poppins text-gray-800 text-center">
                  Bank to bank
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>

        {/* Services */}
        <View className="mt-12 px-4">
          <Text className="text-xl font-poppins font-semibold text-gray-800 mb-3">
            Services
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            // contentContainerStyle={{ paddingHorizontal: 16 }}
          >
            <ServiceItem icon={images.recharge} title="Recharge" />
            <ServiceItem icon={images.charity} title="Charity" />
            <ServiceItem icon={images.loan} title="Loan" />
            <ServiceItem icon={images.gift} title="Gifts" isActive />
            <ServiceItem icon={images.btb} title="Invest" />
          </ScrollView>
        </View>

        {/* Schedule Payments */}
        <View className="mt-16 px-4">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-xl font-poppins font-semibold text-gray-800">
              Schedule Payments
            </Text>
            <TouchableOpacity>
              <Text className="text-xs font-poppins text-blue-500">
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <View className="bg-white rounded-2xl p-2">
            <PaymentItem
              logo={images.netflix}
              name="Netflix"
              date="12/04"
              amount="1.00"
            />
          </View>
          <View className="bg-white rounded-2xl p-2 my-3">
            <PaymentItem
              logo={images.paypal}
              name="Paypal"
              date="14/04"
              amount="3.50"
            />
          </View>
          <View className="bg-white rounded-2xl p-2">
            <PaymentItem
              logo={images.spotify}
              name="Spotify"
              date="10/04"
              amount="3.50"
            />
          </View>
        </View>

        {/* Bottom space */}
        <View className="h-6" />
      </ScrollView>
    </SafeAreaView>
  );
};

// Service Item Component
interface ServiceItemProps {
  icon: any;
  title: string;
  isActive?: boolean;
}

const ServiceItem = ({ icon, title, isActive = false }: ServiceItemProps) => {
  const iconContainerClass = isActive
    ? "w-[96px] h-[90px]  rounded-lg bg-blue-500 font-poppins bg-opacity-20 justify-center items-center mb-1"
    : "w-[96px] h-[90px] bg-gray-200  rounded-lg font-poppins justify-center items-center mb-1";

  const textClass = isActive
    ? "text-[13px] font-poppins font-semibold text-center"
    : "text-[13px] font-poppins font-semibold text-gray-800 text-center";

  return (
    <View className="mr-3">
      <TouchableOpacity>
        <View className={iconContainerClass}>
          <Image
            source={icon}
            // className="w-4 h-4"
            tintColor={isActive ? "white" : undefined}
          />
        </View>
      </TouchableOpacity>
      <Text className={textClass}>{title}</Text>
    </View>
  );
};

// Payment Item Component
interface PaymentItemProps {
  logo: any;
  name: string;
  date: string;
  amount: string;
  hasBorder?: boolean;
}

const PaymentItem = ({
  logo,
  name,
  date,
  amount,
  hasBorder = false,
}: PaymentItemProps) => {
  const containerClass = hasBorder
    ? "flex-row justify-between items-center py-3 px-2 border-b border-gray-100"
    : "flex-row justify-between items-center py-3 px-2";

  return (
    <View className={containerClass}>
      <View className="flex-row items-center">
        <View className="w-10 h-10 rounded-lg overflow-hidden mr-3">
          <Image source={logo} className="w-full h-full" />
        </View>
        <View>
          <Text className="text-sm font-poppins font-medium text-gray-800 mb-0.5">
            {name}
          </Text>
          <Text className="text-xs font-poppins text-gray-500">
            Next Payment: {date}
          </Text>
        </View>
      </View>
      <Text className="text-base font-semibold text-gray-800">
        ${amount}
        <Text className="text-xs font-normal text-gray-500">USD</Text>
      </Text>
    </View>
  );
};

export default Index;
