import { Image, View, TextInput } from 'react-native'
import React from 'react'
import { icons } from '@/constants/icons'

const SearchBar = ({
  placeholder,
  value,
  onChangeText,
}: {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
}) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-4 py-2 w-full">
   <Image source={icons.search} className="w-5 h-5 mr-2"/>
   <TextInput
   placeholder={placeholder}
   placeholderTextColor="#6b7280"
   className="flex-1 text-white bg-purple-200 rounded-full px-4 py-2  "
   value={value}
   onChangeText={onChangeText}
   returnKeyType="search"
   />
    </View>
  )
}

export default SearchBar;
