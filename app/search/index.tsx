import { fetchPopularMovies, getImageUrl, searchMovies, type Movie } from '@/services/api';
import { trackSearch } from '@/services/appwrite';
import { Ionicons } from '@expo/vector-icons';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Keyboard, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SearchScreen = () => {
  const router = useRouter();
  const { query: initialQuery = '', filter } = useLocalSearchParams<{ query?: string; filter?: string }>();

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [isTopRated, setIsTopRated] = useState(filter === 'top_rated');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);

  useEffect(() => {
    if (filter === 'top_rated') {
      setSearchQuery('');
      setIsTopRated(true);
      fetchTopRatedMovies();
    } else if (initialQuery) {
      setSearchQuery(initialQuery);
      setIsTopRated(false);
    }
  }, [filter]);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);

    return () => clearTimeout(timerId);
  }, [searchQuery]);

  const fetchTopRatedMovies = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetchPopularMovies(1);
      setMovies(response.results);
    } catch (err) {
      console.error('Error fetching top rated movies:', err);
      setError('Failed to fetch top rated movies. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchMovies = async () => {
      if (!debouncedQuery) {
        if (isTopRated) {
          await fetchTopRatedMovies();
        } else {
          setMovies([]);
        }
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await searchMovies(debouncedQuery, 1);
        setMovies(response.results);

        if (response.results.length > 0) {
          const movie = response.results[0];
          await trackSearch(debouncedQuery, {
            id: movie.id,
            title: movie.title,
            poster_path: movie.poster_path || ''
          });
        }
      } catch (err) {
        console.error('Error searching movies:', err);
        setError('Failed to fetch movies. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [debouncedQuery, isTopRated]);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
  };

  const handleSubmit = () => {
    Keyboard.dismiss();
  };

  const renderMovieItem = ({ item }: { item: Movie }) => (
    <View className="w-1/2 p-2">
      <Link 
        href={{ pathname: '/movies/[id]', params: { id: item.id.toString() } }}
        asChild
      >
        <TouchableOpacity className="bg-gray-800 rounded-lg overflow-hidden">
          {item.poster_path ? (
            <Image
              source={{ uri: getImageUrl(item.poster_path, 'w500') }}
              className="w-full aspect-[2/3]"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full aspect-[2/3] bg-gray-700 items-center justify-center">
              <Ionicons name="image-outline" size={40} color="#9CA3AF" />
            </View>
          )}
          <View className="p-2">
            <Text className="text-white font-medium" numberOfLines={1}>
              {item.title}
            </Text>
            <Text className="text-gray-400 text-xs">
              {item.release_date ? new Date(item.release_date).getFullYear() : 'N/A'} • {item.vote_average?.toFixed(1) || '0.0'} ⭐
            </Text>
          </View>
        </TouchableOpacity>
      </Link>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <View className="flex-1 px-4 pt-4">
        {/* Header */}
        <View className="flex-row items-center mb-4">
          <TouchableOpacity onPress={() => router.back()} className="mr-3">
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          {isTopRated ? (
            <Text className="text-white text-xl font-bold flex-1 text-center mr-6">Top Rated Movies</Text>
          ) : (
            <TextInput
              className="flex-1 bg-gray-800 text-white rounded-lg px-4 py-2"
              placeholder="Search for movies..."
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={(text) => {
                setSearchQuery(text);
                setIsTopRated(false);
              }}
              autoFocus
            />
          )}
        </View>

        {/* Content */}
        <View className="flex-1">
          {loading ? (
            <View className="flex-1 items-center justify-center">
              <ActivityIndicator size="large" color="#fff" />
            </View>
          ) : error ? (
            <View className="flex-1 items-center justify-center">
              <Text className="text-red-500 text-center">{error}</Text>
            </View>
          ) : movies.length === 0 ? (
            <View className="flex-1 items-center justify-center p-8">
              <Ionicons name="search-outline" size={64} color="#6B7280" />
              <Text className="text-gray-400 text-lg mt-4 text-center">
                {isTopRated 
                  ? 'No top rated movies found' 
                  : searchQuery 
                    ? 'No results found' 
                    : 'Search for movies...'
                }
              </Text>
            </View>
          ) : (
            <>
              {/* Search results header */}
              {!isTopRated && debouncedQuery && (
                <View className="flex-row justify-between items-center mb-4 px-2">
                  <View className="flex-1">
                    <Text className="text-white text-lg font-bold">
                      Search Results for "{debouncedQuery}"
                    </Text>
                  </View>
                  <TouchableOpacity 
                    onPress={() => {
                      setSearchQuery('');
                      setMovies([]);
                    }} 
                    className="p-2"
                  >
                    <Ionicons name="close" size={20} color="#9CA3AF" />
                  </TouchableOpacity>
                </View>
              )}

              {/* Movie list */}
              <FlatList
                data={movies}
                renderItem={renderMovieItem}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              />
            </>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SearchScreen;
