import { useCallback } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { icons } from '@/constants/icons';
import { fetchMovieDetails, TMDB_CONFIG } from '@/services/api';
import { removeSavedMovie, saveMovie, useIsMovieSaved } from '@/services/savedMovies';
import useFetch from '@/services/useService';

interface MovieInfoProps {
  label: string;
  value: string | number | null | undefined;
}

const formatMoney = (amount: number) => {
  if (!amount) {
    return "N/A";
  }

  return `$${Math.round(amount / 1_000_000)}M`;
};

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View className="mb-4 w-[48%] rounded-lg bg-[#171725] px-4 py-3">
    <Text className="text-xs uppercase text-gray-400">{label}</Text>
    <Text className="mt-1 text-base font-semibold text-white" numberOfLines={2}>
      {value || "N/A"}
    </Text>
  </View>
);

const EmptyMovieState = () => {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center bg-[#080812] px-6">
      <View className="h-20 w-20 items-center justify-center rounded-lg bg-[#171725]">
        <Image source={icons.search} className="h-9 w-9 opacity-70" resizeMode="contain" />
      </View>
      <Text className="mt-6 text-center text-2xl font-bold text-white">
        Pick a movie to view details
      </Text>
      <Text className="mt-3 text-center text-base leading-7 text-gray-400">
        Search for a movie or open one from your saved list to see its poster, rating, overview, and more.
      </Text>
      <View className="mt-8 w-full">
        <Pressable
          className="rounded-lg bg-[#a78bfa] py-4"
          onPress={() => router.push("/explore")}
        >
          <Text className="text-center font-semibold text-black">Search Movies</Text>
        </Pressable>
        <Pressable
          className="mt-3 rounded-lg bg-[#171725] py-4"
          onPress={() => router.push("/onboarding")}
        >
          <Text className="text-center font-semibold text-white">Open Saved Movies</Text>
        </Pressable>
      </View>
    </View>
  );
};

const Details = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const movieId = Array.isArray(id) ? id[0] : id;
  const hasMovieId = Boolean(movieId);

  const fetchDetails = useCallback(() => {
    if (!movieId) {
      return Promise.reject(new Error("Missing movie id"));
    }

    return fetchMovieDetails(movieId);
  }, [movieId]);

  const { data: movie, loading, error } = useFetch<MovieDetails>(fetchDetails);
  const saved = useIsMovieSaved(movie?.id);

  const handleSavePress = () => {
    if (!movie) {
      return;
    }

    if (saved) {
      removeSavedMovie(movie.id);
      return;
    }

    saveMovie(movie);
  };

  if (!hasMovieId) {
    return <EmptyMovieState />;
  }

  return (
    <View className="flex-1 bg-[#080812]">
      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#fff" />
          <Text className="mt-4 text-gray-400">Loading movie details...</Text>
        </View>
      ) : error ? (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-center text-lg font-semibold text-white">
            Failed to load movie details
          </Text>
          <Text className="mt-2 text-center text-sm leading-6 text-gray-400">
            We could not find this movie. Try opening it again from Search or Saved Movies.
          </Text>
          <Pressable
            className="mt-6 rounded-lg bg-[#a78bfa] px-5 py-3"
            onPress={() => router.push("/explore")}
          >
            <Text className="font-semibold text-black">Search Movies</Text>
          </Pressable>
        </View>
      ) : movie ? (
        <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 120 }}>
          <ImageBackground
            source={{
              uri: movie.backdrop_path
                ? `${TMDB_CONFIG.image_base_url}${movie.backdrop_path}`
                : "https://placehold.co/1000x563/111827/ffffff.png?text=No+Backdrop",
            }}
            className="h-72 justify-between"
            resizeMode="cover"
          >
            <View className="flex-row items-center justify-between px-5 pt-12">
              <Pressable
                className="h-10 w-10 items-center justify-center rounded-lg bg-black/60"
                onPress={() => router.back()}
              >
                <Image source={icons.arrow} className="h-5 w-5" resizeMode="contain" />
              </Pressable>
              {movie ? (
                <Pressable
                  className="h-10 w-10 items-center justify-center rounded-lg bg-black/60"
                  onPress={handleSavePress}
                >
                  <Image
                    source={icons.save}
                    className="h-5 w-5"
                    resizeMode="contain"
                    tintColor={saved ? "#a78bfa" : "#ffffff"}
                  />
                </Pressable>
              ) : null}
            </View>
            <View className="h-24 bg-black/55 px-5 py-4">
              <Text className="text-2xl font-bold text-white" numberOfLines={2}>
                {movie.title}
              </Text>
              <Text className="mt-1 text-sm text-gray-300" numberOfLines={1}>
                {movie.tagline || movie.genres?.map((genre) => genre.name).join(" / ") || "Movie"}
              </Text>
            </View>
          </ImageBackground>

          <View className="-mt-10 px-5">
            <View className="flex-row">
              <Image
                source={{
                  uri: movie.poster_path
                    ? `${TMDB_CONFIG.image_base_url}${movie.poster_path}`
                    : "https://placehold.co/500x750/1a1a1a/ffffff.png?text=No+Poster",
                }}
                className="h-56 w-36 rounded-lg bg-[#171725]"
                resizeMode="cover"
              />
              <View className="ml-4 flex-1 justify-end pb-2">
                <View className="mb-3 flex-row items-center">
                  <Image source={icons.star} className="mr-2 h-5 w-5" resizeMode="contain" />
                  <Text className="text-lg font-bold text-white">
                    {movie.vote_average?.toFixed(1) || "N/A"}
                  </Text>
                  <Text className="text-sm text-gray-400"> / 10</Text>
                </View>
                <Text className="mb-2 text-sm text-gray-300">
                  {movie.release_date?.split("-")[0] || "N/A"} - {movie.runtime ? `${movie.runtime} min` : "Runtime N/A"}
                </Text>
                <Text className="text-sm text-gray-400" numberOfLines={3}>
                  {movie.status}
                </Text>
              </View>
            </View>

            <View className="mt-8">
              <Text className="mb-3 text-xl font-bold text-white">Overview</Text>
              <Text className="text-base leading-7 text-gray-300">
                {movie.overview || "No overview available."}
              </Text>
            </View>

            <View className="mt-8 flex-row flex-wrap justify-between">
              <MovieInfo
                label="Genres"
                value={movie.genres?.map((genre) => genre.name).join(", ")}
              />
              <MovieInfo
                label="Language"
                value={movie.spoken_languages?.[0]?.english_name || movie.original_language?.toUpperCase()}
              />
              <MovieInfo label="Budget" value={formatMoney(movie.budget)} />
              <MovieInfo label="Revenue" value={formatMoney(movie.revenue)} />
              <MovieInfo label="Country" value={movie.production_countries?.[0]?.name} />
              <MovieInfo label="Production" value={movie.production_companies?.[0]?.name} />
            </View>
          </View>
        </ScrollView>

      ) : null}
      
      {movie ? (
        <TouchableOpacity
          className="absolute bottom-5 right-5 rounded-full bg-[#a78bfa] px-4 py-3"
          onPress={handleSavePress}
        >
          <Text className="font-semibold text-black">
            {saved ? "Remove Saved" : "Save Movie"}
          </Text>
        </TouchableOpacity>
      ) : null}
        


      {/* <TouchableOpacity
        className="absolute bottom-5 right-5 rounded-full bg-[#a78bfa] px-4 py-3"
        onPress={() => router.push(`/movie/${movieId}/reviews`)}
      >
        <Text className="font-semibold text-black">Read Reviews</Text>
      </TouchableOpacity> */}
       <TouchableOpacity
        className="absolute bottom-5 left-5 rounded-full bg-[#a78bfa] px-4 py-3 flex-row items-center"
        onPress={() => router.back()}>
        <Image source={icons.arrow} className="h-5 w-5 rotate-180" resizeMode="contain" />
        <Text className="font-semibold text-black">Go back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Details;
