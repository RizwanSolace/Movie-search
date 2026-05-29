import { icons } from '@/constants/icons';
import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useFetch from '@/services/useService';
import { fetchMovies, TMDB_CONFIG } from '@/services/api';
import { useCallback, useEffect, useRef, useState } from 'react';
import { updateSearchCount } from '@/services/appwrite';
import SearchBar from '../SearchBar';



const Explore = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const lastTrackedQuery = useRef("");
  const hasSearchQuery = searchQuery.trim().length > 0;
  
const fetchMovieList = useCallback(() => {
  return fetchMovies({
    query: searchQuery.trim(),
  })
}, [searchQuery]);

const {data:movies,loading:moviesLoading,error:moviesError,fetchData}=useFetch<Movie[]>(fetchMovieList, false)

useEffect(() => {
  if (!hasSearchQuery) {
    return;
  }

  const timeoutId = setTimeout(() => {
    fetchData().then((fetchedMovies) => {
      const query = searchQuery.trim();

      if (
        !query ||
        !fetchedMovies?.[0] ||
        lastTrackedQuery.current === query.toLowerCase()
      ) {
        return;
      }

      lastTrackedQuery.current = query.toLowerCase();
      updateSearchCount(query, fetchedMovies[0]);
    });
  }, 500);

  return () => clearTimeout(timeoutId);
}, [fetchData, hasSearchQuery, searchQuery]);


  return (
    <SafeAreaView className="flex-1 px-5" edges={["top"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
      <View className="mt-4">
        <SearchBar
          placeholder="Search movies"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      {hasSearchQuery && moviesLoading ? (
        <ActivityIndicator size="large" color="#fff" className="mt-10" />
      ) : hasSearchQuery && moviesError ? (
        <Text className="text-red-500 mt-10">Failed to load movies</Text>
      ) : null}
     {
        !hasSearchQuery && (
          <View className="items-center mt-10">
            <Image source={icons.logo} className="w-40 h-40"/>
            <Text className="text-black-400 text-lg mt-4">Start searching for movies</Text>
          </View>
        )

     }
     {hasSearchQuery && !moviesLoading && (movies?.length ?? 0) === 0 && (
        <View className="items-center mt-10">
          <Image source={icons.search} className="w-20 h-20"/>
          <Text className="text-gray-400 text-lg mt-4">
            No results found for {searchQuery.trim()}
          </Text>
        </View>
      )}
      {hasSearchQuery && !moviesLoading && (movies?.length ?? 0) > 0 && (
     <Text className="text-black-400 text-lg font-bold mb-4 mt-8">
         Search Results for {searchQuery.trim()}
      </Text>
      )}
      
      <FlatList
        data={hasSearchQuery ? movies ?? [] : []}
        keyExtractor={(movie) => movie.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item: movie }) => (
          <Pressable
            className="w-1/2 px-2 mb-4"
            onPress={() => router.push(`/movie/${movie.id}`)}
          >
            <Image
              source={{
                uri: movie.poster_path
                  ? `${TMDB_CONFIG.image_base_url}${movie.poster_path}`
                  : "https://via.placeholder.com/500x750?text=No+Image",
              }}
              className="w-full rounded-lg"
              style={{ aspectRatio: 2 / 3 }}
              resizeMode="cover"
            />
              <Text className="text-white-400 font-semibold mt-2" numberOfLines={1}>
                {movie.title}
              </Text>
              <Text className="text-gray-400 text-sm mt-1">
                {movie.release_date?.split("-")[0] || "N/A"}
              </Text>
              <Text className="text-yellow-400 text-sm mt-1">
                Rating: {movie.vote_average?.toFixed(1) || "N/A"}
              </Text>
          </Pressable>
        )}
      />
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default Explore
