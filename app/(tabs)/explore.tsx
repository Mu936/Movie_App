import SearchBar from '@/components/SearchBar';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function ExploreScreen() {
  const router = useRouter();

  const handleSearchPress = () => {
    // Navigate to search screen
    router.push('/search');
  };

  const handleSeeAllPress = () => {
    // Navigate to search with top_rated filter
    router.push({ pathname: '/search', params: { filter: 'top_rated' } });
  };

  return (
    <View className="flex-1 bg-gray-900">
      {/* Background with subtle gradient */}
      <View className="absolute w-full h-full bg-gradient-to-b from-gray-900 to-gray-800 z-0" />
      
      {/* Content */}
      <ScrollView 
        className="flex-1 z-10"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          minHeight: '100%',
          paddingBottom: 20,
        }}
      >
        {/* Search Bar */}
        <View className="px-4 mt-4">
          <SearchBar
            placeholder="Search for movies..."
            onPress={handleSearchPress}
          />
        </View>

        {/* Categories Section */}
        <View className="mt-8 px-4">
          <Text className="text-white text-xl font-bold mb-4">Categories</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            className="pb-4"
          >
            {['Action', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Sci-Fi', 'Romance', 'Documentary'].map((category) => (
              <Link
                key={category}
                href={{ pathname: '/search', params: { query: category } }}
                asChild
              >
                <TouchableOpacity className="bg-gray-800 rounded-full px-4 py-2 mr-3">
                  <Text className="text-white">{category}</Text>
                </TouchableOpacity>
              </Link>
            ))}
          </ScrollView>
        </View>

        {/* Top Rated Section */}
        <View className="mt-4 px-4">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-white text-xl font-bold">Top Rated</Text>
            <TouchableOpacity 
              className="flex-row items-center"
              onPress={handleSeeAllPress}
            >
              <Text className="text-blue-400 text-sm mr-1">See All</Text>
              <Ionicons name="chevron-forward" size={16} color="#60A5FA" />
            </TouchableOpacity>
          </View>
          <View className="flex-row flex-wrap justify-between">
            {/* Movie cards will be mapped here */}
            <View className="w-[48%] bg-gray-800 rounded-lg p-2 mb-4">
              <View className="w-full aspect-[2/3] bg-gray-700 rounded-lg mb-2" />
              <Text className="text-white font-medium" numberOfLines={1}>Movie Title</Text>
              <Text className="text-gray-400 text-sm">2023 • Action</Text>
            </View>
            <View className="w-[48%] bg-gray-800 rounded-lg p-2 mb-4">
              <View className="w-full aspect-[2/3] bg-gray-700 rounded-lg mb-2" />
              <Text className="text-white font-medium" numberOfLines={1}>Movie Title</Text>
              <Text className="text-gray-400 text-sm">2023 • Action</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
