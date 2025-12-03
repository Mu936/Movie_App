import { Link } from 'expo-router';
import { Image, Text, View } from 'react-native';

interface TrendingCardProps {
  movie: {
    movieId: string;
    posterUrl: string;
    title: string;
  };
  index: number;
}

const TrendingCard = ({ movie, index }: TrendingCardProps) => {
  const { movieId, posterUrl, title } = movie;

  return (
    <Link href={`/movies/${movieId}`} asChild>
      <View className="w-32 relative pl-5">
        <Image
          source={{ uri: posterUrl }}
          className="w-32 h-48 rounded-lg"
          resizeMode="cover"
        />

        <View className="absolute bottom-2 left-0 px-2 py-1 rounded-md bg-black/60">
          <Text className="text-white font-bold text-xl">{index + 1}</Text>
        </View>

        <Text
          className="text-sm font-bold mt-2 text-gray-200"
          numberOfLines={2}
        >
          {title}
        </Text>
      </View>
    </Link>
  );
};

export default TrendingCard;
