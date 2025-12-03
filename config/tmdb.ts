// Get your API key from https://www.themoviedb.org/settings/api
export const TMDB_API_KEY = 'YOUR_TMDB_API_KEY';
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Image sizes for different use cases
export const IMAGE_SIZES = {
  poster: {
    small: `${TMDB_IMAGE_BASE_URL}/w154`,
    medium: `${TMDB_IMAGE_BASE_URL}/w342`,
    large: `${TMDB_IMAGE_BASE_URL}/w500`,
    xlarge: `${TMDB_IMAGE_BASE_URL}/w780`,
  },
  backdrop: {
    small: `${TMDB_IMAGE_BASE_URL}/w300`,
    medium: `${TMDB_IMAGE_BASE_URL}/w780`,
    large: `${TMDB_IMAGE_BASE_URL}/w1280`,
  },
  profile: {
    small: `${TMDB_IMAGE_BASE_URL}/w45`,
    medium: `${TMDB_IMAGE_BASE_URL}/w185`,
    large: `${TMDB_IMAGE_BASE_URL}/h632`,
  },
};

// API endpoints
export const ENDPOINTS = {
  trending: `${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}`,
  popular: `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}`,
  topRated: `${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}`,
  upcoming: `${TMDB_BASE_URL}/movie/upcoming?api_key=${TMDB_API_KEY}`,
  search: (query: string) => 
    `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`,
  movieDetails: (id: number) => 
    `${TMDB_BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}&append_to_response=videos,credits,similar`,
  genreList: `${TMDB_BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}`,
  moviesByGenre: (genreId: number) => 
    `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genreId}`,
};
