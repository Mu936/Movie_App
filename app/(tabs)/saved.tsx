import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

export default function SavedScreen() {
  return (
    <View className="flex-1 bg-gray-900 px-10">
      <View className="flex-1 items-center justify-center flex-col gap-5">
        <Ionicons name="bookmark-outline" size={48} color="#FFFFFF" />
        <Text className="text-base text-gray-400">Saved</Text>
      </View>
    </View>
  );
}
