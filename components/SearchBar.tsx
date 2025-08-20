import { View, TextInput, Image } from "react-native";

import { images } from "@/constants/images";

interface Props {
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onPress?: () => void;
  onSubmitEditing?: () => void;// Add this prop to handle submit

}

const SearchBar = ({ placeholder, value, onChangeText, onPress, onSubmitEditing }: Props) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
     
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        className="flex-1 ml-2 text-white"
        placeholderTextColor="#A8B5DB"
        onSubmitEditing={onSubmitEditing} // Handle submission

      />
    </View>
  );
};

export default SearchBar;
