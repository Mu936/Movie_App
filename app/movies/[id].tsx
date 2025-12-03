import { getMovieDetails } from '@/services/api';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';

interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date?: string;
  runtime?: number;
  vote_average?: number;
  vote_count?: number;
  genres?: { id: number; name: string }[];
  budget?: number;
  revenue?: number;
  production_companies?: { id: number; name: string }[];
}

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View className="flex-col items-start justify-center mt-5">
    <Text className="text-gray-400 text-sm">{label}</Text>
    <Text className="text-gray-100 font-bold text-sm mt-2">{value ?? 'N/A'}</Text>
  </View>
);

const MovieDetailsScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadDetails = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        const data = await getMovieDetails(Number(id));
        setMovie(data as MovieDetails);
      } catch (err) {
        setError('Failed to load movie details.');
        console.error('Movie details error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [id]);

  if (loading) {
    return (
      <View className="flex-1 bg-gray-900 items-center justify-center">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="text-white mt-2">Loading movie...</Text>
      </View>
    );
  }

  if (error || !movie) {
    return (
      <View className="flex-1 bg-gray-900 items-center justify-center p-4">
        <Text className="text-red-400 text-center mb-4">{error ?? 'Movie not found.'}</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-2 px-4 py-2 bg-blue-600 rounded-lg flex-row items-center"
        >
          <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
          <Text className="text-white ml-2">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const year = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';
  const runtime = movie.runtime ? `${movie.runtime}m` : 'N/A';
  const genres = movie.genres?.map((g) => g.name).join(' - ') ?? 'N/A';
  const budget = movie.budget ? `$${Math.round(movie.budget / 1_000_000)}M` : 'N/A';
  const revenue = movie.revenue ? `$${Math.round(movie.revenue / 1_000_000)}M` : 'N/A';
  const companies = movie.production_companies
    ?.map((c) => c.name)
    .join(' - ') ?? 'N/A';

  return (
    <View className="flex-1 bg-gray-900">
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        {/* Poster */}
        <View>
          {movie.poster_path ? (
            <Image
              source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
              className="w-full h-[550px]"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full h-[550px] bg-gray-800 items-center justify-center">
              <Ionicons name="image-outline" size={48} color="#6B7280" />
            </View>
          )}
        </View>

        {/* Content */}
        <View className="flex-col items-start justify-center mt-5 px-5">
          <Text className="text-white font-bold text-xl">{movie.title}</Text>

          <View className="flex-row items-center gap-1 mt-2">
            <Text className="text-gray-400 text-sm">{year}</Text>
            <Text className="text-gray-400 text-sm">•</Text>
            <Text className="text-gray-400 text-sm">{runtime}</Text>
          </View>

          <View className="flex-row items-center bg-gray-800 px-2 py-1 rounded-md gap-1 mt-2">
            <Ionicons name="star" size={14} color="#FBBF24" />
            <Text className="text-white font-bold text-sm">
              {Math.round(movie.vote_average ?? 0)} / 10
            </Text>
            <Text className="text-gray-400 text-sm">({movie.vote_count ?? 0} votes)</Text>
          </View>

          <MovieInfo label="Overview" value={movie.overview} />
          <MovieInfo label="Genres" value={genres} />

          <View className="flex-row justify-between w-1/2 mt-5">
            <View className="flex-1 mr-2">
              <MovieInfo label="Budget" value={budget} />
            </View>
            <View className="flex-1 ml-2">
              <MovieInfo label="Revenue" value={revenue} />
            </View>
          </View>

          <MovieInfo label="Production Companies" value={companies} />
        </View>
      </ScrollView>

      {/* Go Back button */}
      <TouchableOpacity
        onPress={() => router.back()}
        className="absolute bottom-5 left-0 right-0 mx-5 bg-blue-600 rounded-lg py-3.5 flex-row items-center justify-center z-50"
      >
        <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
        <Text className="text-white font-semibold text-base ml-2">Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieDetailsScreen;
