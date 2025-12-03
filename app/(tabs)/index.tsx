import SearchBar from '@/components/SearchBar';
import TrendingCard from '@/components/TrendingCard';
import { fetchPopularMovies, getImageUrl, type Movie } from '@/services/api';
import { getTrendingMovies } from '@/services/appwrite';
import { Link, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const router = useRouter();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [trendingMovies, setTrendingMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        
        // Load popular movies from TMDB
        const popularData = await fetchPopularMovies(1);
        setMovies(popularData.results);
        
        // Load trending searches from Appwrite
        const trendingSearches = await getTrendingMovies(5);
        console.log('Trending movies data:', JSON.stringify(trendingSearches, null, 2));
        setTrendingMovies(trendingSearches);
        
      } catch (err) {
        setError('Failed to load movies. Please try again later.');
        console.error('Error fetching movies:', err);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  const handleSearchPress = () => {
    router.push('/search');
  };

  const renderTrendingItem = ({ item, index }: { item: any; index: number }) => {
    // Debug the item structure
    console.log(`Trending item ${index}:`, JSON.stringify(item, null, 2));
    
    // Try to get the poster URL from different possible fields
    const posterPath = item.poster_path || item.poster_url || '';
    const posterUrl = posterPath.startsWith('http') 
      ? posterPath 
      : posterPath 
        ? `https://image.tmdb.org/t/p/w500${posterPath}`
        : 'https://via.placeholder.com/150x225?text=No+Image';
      
    return (
      <View className="mr-4">
        <TrendingCard
          movie={{
            movieId: String(item.movie_id || item.id || ''),
            posterUrl: posterUrl,
            title: item.title || 'Unknown Title',
          }}
          index={index}
        />
      </View>
    );
  };

  const renderMovieItem = ({ item }: { item: Movie }) => (
    <View className="w-1/2 p-2">
      <Link
        href={{ pathname: '/movies/[id]', params: { id: String(item.id) } }}
        asChild
      >
        <View className="bg-gray-800 rounded-lg overflow-hidden">
          {item.poster_path ? (
            <Image
              source={{ uri: getImageUrl(item.poster_path, 'w342') }}
              className="w-full aspect-[2/3]"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full aspect-[2/3] bg-gray-700 items-center justify-center">
              <Ionicons name="film-outline" size={40} color="#9ca3af" />
            </View>
          )}
          <View className="p-2">
            <Text className="text-white font-medium text-sm" numberOfLines={1}>
              {item.title}
            </Text>
            <View className="flex-row items-center mt-1">
              <Ionicons name="star" size={16} color="#fbbf24" />
              <Text className="text-yellow-400 text-xs ml-1">
                {item.vote_average?.toFixed(1) || 'N/A'}
              </Text>
            </View>
          </View>
        </View>
      </Link>
    </View>
  );

  const ListHeader = () => (
    <View className="px-4">
      {/* Header */}
      <View className="pt-12 pb-4">
        <View className="flex-row items-center justify-between">
          <Text className="text-2xl font-bold text-white">Movie App</Text>
          <View className="flex-row space-x-4">
            <Ionicons name="notifications-outline" size={24} color="white" />
            <Ionicons name="search" size={24} color="white" onPress={handleSearchPress} />
          </View>
        </View>

        {/* Search Bar */}
        <View className="mt-6">
          <SearchBar
            placeholder="Search for a movie..."
            onPress={handleSearchPress}
          />
        </View>

        {/* Trending Section */}
        <View className="mt-6">
          <Text className="text-white text-xl font-bold mb-3">Trending Now</Text>
          {trendingMovies.length > 0 ? (
            <FlatList
              data={trendingMovies}
              renderItem={renderTrendingItem}
              keyExtractor={(item) => item.$id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 16 }}
            />
          ) : (
            <Text className="text-gray-400">No trending searches yet</Text>
          )}
        </View>

        {/* Categories */}
        <View className="mt-8">
          <Text className="text-white text-xl font-bold mb-4">Categories</Text>
          <View className="flex-row flex-wrap mt-4">
            {['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Thriller'].map((category) => (
              <Link
                key={category}
                href={{ pathname: '/search', params: { query: category } }}
                asChild
              >
                <TouchableOpacity className="px-4 py-2 bg-gray-800 rounded-full mr-2 mb-2">
                  <Text className="text-white text-sm">{category}</Text>
                </TouchableOpacity>
              </Link>
            ))}
          </View>
        </View>

        <Text className="text-white text-xl font-bold mt-8 mb-4">Popular Movies</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View className="flex-1 bg-gray-900 items-center justify-center">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="text-white mt-2">Loading movies...</Text>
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
      <FlatList
        data={movies}
        renderItem={renderMovieItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center p-8">
            <Ionicons name="film-outline" size={48} color="#6B7280" />
            <Text className="text-gray-400 text-center mt-4">No movies found</Text>
          </View>
        }
      />
    </View>
  );
};

export default HomeScreen;