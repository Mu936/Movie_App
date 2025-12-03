import { View, TextInput, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SearchBarProps {
  placeholder: string;
  onPress?: () => void;
  onChangeText?: (text: string) => void;
  value?: string;
}

export default function SearchBar({ 
  placeholder, 
  onPress, 
  onChangeText, 
  value = '' 
}: SearchBarProps) {
  return (
    <TouchableOpacity 
      className="flex-row items-center bg-gray-800 rounded-xl px-4 py-3"
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons name="search" size={20} color="#A8A5B0" />
      <TextInput
        className="flex-1 ml-3 text-white text-base"
        placeholder={placeholder}
        placeholderTextColor="#A8A5B0"
        value={value}
        onChangeText={onChangeText}
        editable={!!onPress} // Disable input if onPress is provided
        selectTextOnFocus={!onPress} // Only select text if input is enabled
      />
      {value ? (
        <TouchableOpacity onPress={() => onChangeText?.('')} className="ml-2">
          <Ionicons name="close-circle" size={20} color="#A8A5B0" />
        </TouchableOpacity>
      ) : null}
    </TouchableOpacity>
  );
}
