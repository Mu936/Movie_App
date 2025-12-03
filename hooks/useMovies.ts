import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { ENDPOINTS, IMAGE_SIZES } from '@/config/tmdb';

type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
};

type MoviesResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};

const useMovies = () => {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [loading, setLoading] = useState({
    trending: true,
    popular: true,
  });
  const [error, setError] = useState<string | null>(null);

  const getImageUrl = (path: string | null, type: 'poster' | 'backdrop' = 'poster', size: keyof typeof IMAGE_SIZES.poster = 'medium') => {
    if (!path) return null;
    return `${IMAGE_SIZES[type][size]}${path}`;
  };

  const formatMovieData = (movie: Movie) => ({
    ...movie,
    posterUrl: getImageUrl(movie.poster_path, 'poster'),
    backdropUrl: getImageUrl(movie.backdrop_path, 'backdrop'),
    releaseYear: movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A',
    rating: movie.vote_average.toFixed(1),
  });

  const fetchMovies = useCallback(async (endpoint: string, setter: (movies: Movie[]) => void, key: keyof typeof loading) => {
    try {
      setLoading(prev => ({ ...prev, [key]: true }));
      const response = await axios.get<MoviesResponse>(endpoint);
      const formattedMovies = response.data.results.map(formatMovieData);
      setter(formattedMovies);
    } catch (err) {
      console.error(`Error fetching movies:`, err);
      setError('Failed to fetch movies. Please try again later.');
    } finally {
      setLoading(prev => ({ ...prev, [key]: false }));
    }
  }, []);

  useEffect(() => {
    fetchMovies(ENDPOINTS.trending, setTrending, 'trending');
    }, [fetchMovies]);

  useEffect(() => {
    fetchMovies(ENDPOINTS.popular, setPopular, 'popular');
  }, [fetchMovies]);

  const searchMovies = async (query: string) => {
    if (!query.trim()) return [];
    try {
      const response = await axios.get<MoviesResponse>(ENDPOINTS.search(query));
      return response.data.results.map(formatMovieData);
    } catch (err) {
      console.error('Error searching movies:', err);
      setError('Failed to search movies. Please try again.');
      return [];
    }
  };

  return {
    trending,
    popular,
    loading,
    error,
    searchMovies,
    getImageUrl,
  };
};

export default useMovies;
