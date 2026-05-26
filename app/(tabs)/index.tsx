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
import { useCallback, useEffect } from 'react';
import {
  View,
  Image,
  FlatList,
  ActivityIndicator,
  Text,
  Pressable,
} from 'react-native';
import {images} from "@/constants/images";
import {icons} from "@/constants/icons";
import useFetch from '@/services/useService';
import { fetchMovies, TMDB_CONFIG } from '@/services/api';
import { useRouter } from 'expo-router';
import {searchcountry} from '@/services/appwrite';




export default function Index() {
  const router = useRouter();
  const fetchMovieList = useCallback(() => {
    return fetchMovies({
      query: "",
    })
  }, []);
  const {data:movies,loading:moviesLoading,error:moviesError,fetchData}=useFetch<Movie[]>(fetchMovieList, false)

  useEffect(() => {
    
    const timeoutId = setTimeout(() => {
      fetchData();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [fetchData]);

  useEffect(() => {
    if(movies?.[0]){
      searchcountry("India", movies[0])
    }
  }, [movies])
  return (
    <View className="flex-1 px-5">
      <Image source={images.bg} className="absolute w-full z-0"/>

      {moviesLoading ? (
        <ActivityIndicator size="large" color="#fff" className="mt-10"/>
      ) : moviesError ? (
        <Text className="text-red-500 mt-10">Failed to load movies</Text>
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
              <Image source={icons.logo} className="w-40 h-40 mt-10 self-center"/>
              {/* <View className="mt-10">
                <SearchBar
                  placeholder="Search movies"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View> */}
              <Text className="text-black-200 text-lg font-bold mb-4 mt-8">
                Popular Movies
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
