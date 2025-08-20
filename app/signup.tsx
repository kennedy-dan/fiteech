import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  Alert,
} from "react-native";
import React, { useState } from "react";
import { images } from "@/constants/images";
import SearchBar from "@/components/SearchBar";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import * as LocalAuthentication from "expo-local-authentication";
import { useRoute } from "@react-navigation/native";
import { useRouter } from "expo-router";

const Login = () => {
  const [username, setUserName] = useState("");
  const router = useRouter();
  const onChangeText = (text: string) => {
    setUserName(text);
  };
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const onChangePassword = (text: string) => {
    setPassword(text);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };


  
  // Then modify your handleBiometricAuth function to first request permission
  const handleBiometricAuth = async () => {
    try {
      // First check if biometrics are available
      const compatible = await LocalAuthentication.hasHardwareAsync();
      console.log("Biometric hardware available:", compatible);
      
      if (!compatible) {
        Alert.alert("Incompatible Device", "Your device does not support biometric authentication.");
        return;
      }
      
      // Check if any biometrics are enrolled
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      console.log("Biometrics enrolled:", enrolled);
      
      if (!enrolled) {
        Alert.alert(
          "No Biometrics Found",
          Platform.OS === "ios" 
            ? "Please set up Face ID on your device."
            : "Please set up fingerprint authentication on your device."
        );
        return;
      }
      
      // Get available authentication types (useful for debugging)
      const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
      console.log("Supported auth types:", types);
      
      // Attempt authentication with more debugging info
      console.log("Attempting authentication...");
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Authenticate to continue",
        // Don't disable the fallback for now to see what happens
        disableDeviceFallback: false,
        fallbackLabel: "Use passcode instead"
      });
      
      console.log("Authentication result:", JSON.stringify(result));
      
      if (result.success) {
        console.log("Authentication successful");
        router.replace("/");
      } else {
        console.log("Authentication failed:", result.error);
        // You could add specific handling based on result.error
      }
    } catch (error) {
      console.error("Authentication error:", error);
      const errorMessage = error instanceof Error ? error.message : "Something went wrong";
      Alert.alert("Authentication Error", errorMessage);
    }
  };

  const BiometricIcon = () => {
    return (
      <TouchableOpacity
        className="mt-8 items-center"
        onPress={handleBiometricAuth}
      >
        {Platform.OS === "ios" ? (
          <MaterialCommunityIcons name="face-recognition" size={48} color="black" />
        ) : (
          <Image
            source={images.fingerprint}
            className="w-12 h-12"
            resizeMode="contain"
          />
        )}
        <Text className="font-poppins text-white mt-2">
          {Platform.OS === "ios" ? "Use Face ID" : "Use Fingerprint"}
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <View className="flex-1 pt-5  bg-[#23303B]">
       
        <View className="flex-row justify-end">
       
          <Image source={images.onboardEclipse} />
        </View>
        <Text className="font-poppins text-center text-white text-[30px] tracking-[1px]">
          Create Your Account
        </Text>
        <View className="flex-row justify-center mt-10 ">
          <View className="  bg-white  rounded-md  w-[80%] py-5 mt-5 ">
            <TextInput
              onPress={() => {}}
              placeholder="Name "
              // className="flex-1 ml-2 "
              placeholderTextColor="#A8B5DB"
              className=" ml-5 font-poppins text-black"
              value={username}
              onChangeText={onChangeText}
            />
          </View>
        </View>
        <View className="flex-row justify-center mt-10 ">
          <View className="  bg-white  rounded-md  w-[80%] py-5  ">
            <TextInput
              onPress={() => {}}
              placeholder="Email "
              // className="flex-1 ml-2 "
              placeholderTextColor="#A8B5DB"
              className=" ml-5 font-poppins text-black"
              value={email}
              onChangeText={onChangeText}
            />
          </View>
        </View>
        <View className="flex-row justify-center mt-10">
          <View className="  bg-white flex-row justify-between rounded-md pl-4  w-[80%] py-5 ">
            <TextInput
              onPress={() => {}}
              placeholder="Password "
              // className="flex-1 ml-2 "
              placeholderTextColor="#A8B5DB"
              className=" font-poppins text-black"
              value={password}
              onChangeText={onChangePassword}
              secureTextEntry={!showPassword}
            />

            <TouchableOpacity
              onPress={togglePasswordVisibility}
              className="mr-4"
            >
              <Image source={images.eyeslach} />
            </TouchableOpacity>
          </View>
        </View>

        <View className="flex-row justify-center mt-10">
          <View className="  bg-white flex-row justify-between rounded-md pl-4  w-[80%] py-5 ">
            <TextInput
              onPress={() => {}}
              placeholder="Confirm Password "
              // className="flex-1 ml-2 "
              placeholderTextColor="#A8B5DB"
              className=" font-poppins text-black"
              value={password}
              onChangeText={onChangePassword}
              secureTextEntry={!showPassword}
            />

            <TouchableOpacity
              onPress={togglePasswordVisibility}
              className="mr-4"
            >
              <Image source={images.eyeslach} />
            </TouchableOpacity>
          </View>
        </View>
        <View className="flex-row justify-center mt-10">

        <TouchableOpacity className="mt-5 w-[80%] rounded-md bg-[#456EFE] " >
          <Text className="text-white text-center font-poppins text-[20px] py-5">
            Login
          </Text>
        </TouchableOpacity>
        </View>

   
      </View>
    </TouchableWithoutFeedback>
  );
};
export default Login;
