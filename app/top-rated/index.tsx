import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useFetch } from '@/hooks/useFetch';
import { getTopRatedMovies } from '@/services/api';
import { Ionicons } from '@expo/vector-icons';

const TopRatedScreen = () => {
  const router = useRouter();
  
  const { data, loading, error } = useFetch(() => getTopRatedMovies(1));

  if (loading) {
    return (
      <View className="flex-1 bg-gray-900 items-center justify-center">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="text-white mt-2">Loading top rated movies...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-gray-900 items-center justify-center p-4">
        <Text className="text-red-400 text-center">{error}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-900">
      <View className="absolute w-full h-full bg-gradient-to-b from-gray-900 to-gray-800 z-0" />
      
      <FlatList
        data={data?.results || []}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View className="p-4 border-b border-gray-800">
            <Text className="text-white text-lg font-semibold">{item.title}</Text>
            <View className="flex-row items-center mt-1">
              <Ionicons name="star" size={16} color="#fbbf24" />
              <Text className="text-yellow-400 text-sm ml-1">
                {item.vote_average.toFixed(1)}
              </Text>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export default TopRatedScreen;
