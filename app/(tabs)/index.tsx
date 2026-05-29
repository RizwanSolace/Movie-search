// import { View, Text, StyleSheet } from 'react-native';


// export default function HomeScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Hello Rizwan 🚀</Text>
//       <Text style={styles.subtitle}>
//         My first React Native Expo App
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#0f172a',
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: 'white',
//   },
//   subtitle: {
//     fontSize: 18,
//     color: '#cbd5e1',
//     marginTop: 10,
//   },
// });
//
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies, TMDB_CONFIG } from '@/services/api';
import { getTrendingSearches, updateSearchCount } from '@/services/appwrite';
import useFetch from '@/services/useService';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    Text,
    View,
} from 'react-native';
import SearchBar from '../SearchBar';




export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const trimmedSearchQuery = searchQuery.trim();
  const lastTrackedQuery = useRef("");
  const{
  data:trendingmovies,
  loading:trendingmoviesLoading,
  error:trendingmoviesError,
  fetchData: fetchTrendingMovies,
  }=useFetch<TrendingMovie[]>(getTrendingSearches, true)
  
  const router = useRouter();
  const fetchMovieList = useCallback(() => {
    return fetchMovies({
      query: trimmedSearchQuery,
    })
  }, [trimmedSearchQuery]);
  const {data:movies,loading:moviesLoading,error:moviesError,fetchData}=useFetch<Movie[]>(fetchMovieList, false)

  useEffect(() => {
    
    const timeoutId = setTimeout(() => {
      fetchData().then((fetchedMovies) => {
        const query = trimmedSearchQuery.toLowerCase();

        if (
          !query ||
          !fetchedMovies?.[0] ||
          lastTrackedQuery.current === query
        ) {
          return;
        }

        lastTrackedQuery.current = query;
        updateSearchCount(trimmedSearchQuery, fetchedMovies[0]).then(() => {
          fetchTrendingMovies();
        });
      });
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [fetchData, fetchTrendingMovies, trimmedSearchQuery]);

  
  return (
    <View className="flex-1 px-5">
      <Image source={images.bg} className="absolute w-full z-0"/>

      {moviesLoading || trendingmoviesLoading ? (
        <ActivityIndicator size="large" color="#fff" className="mt-10"/>
      ) : moviesError ? (
        <Text className="text-red-500 mt-10">Failed to load movies: {moviesError?.message}</Text>
      ) : trendingmoviesError ? (
        <Text className="text-yellow-500 mt-10">Note: Trending searches unavailable</Text>
      ) : (
        <FlatList
          data={movies ?? []}
          keyExtractor={(movie) => movie.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListHeaderComponent={
            <>
             
              {
                !trimmedSearchQuery && (trendingmovies?.length ?? 0) > 0 && (
                  <View className="mt-10">
                    <Text className="text-gray-400 text-sm mb-2">Trending Searches</Text>
                    <FlatList
                      data={trendingmovies}
                      keyExtractor={(item) => item.Movie_id.toString()}
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={{ paddingBottom: 10 }}
                      renderItem={({ item }) => (
                        <Pressable
                          className="mr-4"
                          style={{ width: 120 }}
                          onPress={() => router.push(`/movie/${item.Movie_id}`)}
                        >
                          <Image
                            source={{
                              uri:
                                item.Poster_URL ||
                                "https://placehold.co/500x750/1a1a1a/ffffff.png?text=No+Poster",
                            }}
                            className="w-full rounded-lg bg-dark-200"
                            style={{ aspectRatio: 2 / 3 }}
                            resizeMode="cover"
                          />

                          <Text className="text-white-400 mt-2" numberOfLines={1}>
                            {item.title}
                          </Text>
                         

                          
                        </Pressable>
                      )}
                    />
                  </View>
                )
              }
              <Text className="text-black-200 text-lg font-bold mb-4 mt-8">
                {trimmedSearchQuery ? `Search Results for ${trimmedSearchQuery}` : "Popular Movies"}
              </Text>

            </>
          }
          ListEmptyComponent={
            <Text className="text-gray-400 text-center mt-20">
              No movies found.
            </Text>
          }
          renderItem={({ item: movie }) => (
            <Pressable
              className="mb-6"
              style={{ width: "48%" }}
              onPress={() => router.push(`/movie/${movie.id}`)}
            >
              <Image
                source={{
                  uri: movie.poster_path
                    ? `${TMDB_CONFIG.image_base_url}${movie.poster_path}`
                    : "https://placehold.co/500x750/1a1a1a/ffffff.png?text=No+Poster",
                }}
                className="w-full rounded-lg bg-dark-200"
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
      )}
            </View>
  )
}
