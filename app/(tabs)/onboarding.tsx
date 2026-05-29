import { FlatList, Image, Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { icons } from '@/constants/icons';
import { TMDB_CONFIG } from '@/services/api';
import { removeSavedMovie, useSavedMovies } from '@/services/savedMovies';

const SavedMovies = () => {
  const router = useRouter();
  const savedMovies = useSavedMovies();

  return (
    <View className="flex-1 bg-[#080812] px-5 pt-12">
      <Text className="text-2xl font-bold text-white">Saved Movies</Text>
      <Text className="mt-1 text-sm text-gray-400">
        Movies you save from the details page will appear here.
      </Text>

      <FlatList
        data={savedMovies}
        keyExtractor={(movie) => movie.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: 24 }}
        ListEmptyComponent={
          <View className="mt-24 items-center px-6">
            <Image source={icons.save} className="h-16 w-16 opacity-50" resizeMode="contain" />
            <Text className="mt-5 text-center text-lg font-semibold text-white">
              No saved movies yet
            </Text>
            <Text className="mt-2 text-center text-sm leading-6 text-gray-400">
              Open a movie and tap Save Movie to build your watchlist.
            </Text>
          </View>
        }
        renderItem={({ item: movie }) => (
          <View className="mb-6" style={{ width: "48%" }}>
            <Pressable onPress={() => router.push(`/movie/${movie.id}`)}>
              <Image
                source={{
                  uri: movie.poster_path
                    ? `${TMDB_CONFIG.image_base_url}${movie.poster_path}`
                    : "https://placehold.co/500x750/1a1a1a/ffffff.png?text=No+Poster",
                }}
                className="w-full rounded-lg bg-[#171725]"
                style={{ aspectRatio: 2 / 3 }}
                resizeMode="cover"
              />
              <Text className="mt-2 font-semibold text-white" numberOfLines={1}>
                {movie.title}
              </Text>
              <Text className="mt-1 text-sm text-gray-400">
                {movie.release_date?.split("-")[0] || "N/A"}
              </Text>
              <Text className="mt-1 text-sm text-yellow-400">
                Rating: {movie.vote_average?.toFixed(1) || "N/A"}
              </Text>
            </Pressable>
            <Pressable
              className="mt-3 rounded-lg bg-[#171725] py-2"
              onPress={() => removeSavedMovie(movie.id)}
            >
              <Text className="text-center text-sm font-semibold text-red-300">
                Remove
              </Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
};

export default SavedMovies;
