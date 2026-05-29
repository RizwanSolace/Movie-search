import { Client, Databases, ID, Models, Query } from 'react-native-appwrite';
import { TMDB_CONFIG } from './api';

export const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID || "";
export const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID || "";
export const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || "";

let database: Databases | null = null;

// Initialize Appwrite safely with extra error handling
try {
  if (DATABASE_ID && PROJECT_ID && process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT) {
    const client = new Client()
      .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT)
      .setProject(PROJECT_ID);
    
    database = new Databases(client);
  }
} catch (error) {
  console.warn('Appwrite initialization warning:', error instanceof Error ? error.message : 'Unknown error');
}

type SearchCountDocument = Models.Document & TrendingMovie;

export const updateSearchCount = async (query: string, movie?: Movie) => {
    if (!database) {
        console.warn('Appwrite not initialized, skipping search count update');
        return null;
    }

    const searchterm = query.trim().toLowerCase();

    if (!searchterm || !movie) {
        return null;
    }

    try {
        const existingSearch = await database.listDocuments<SearchCountDocument>(
            DATABASE_ID,
            COLLECTION_ID,
            [Query.equal("searchterm", searchterm), Query.limit(1)]
        );

        if (existingSearch.documents.length > 0) {
            const document = existingSearch.documents[0];

            await database.updateDocument<SearchCountDocument>(
                DATABASE_ID,
                COLLECTION_ID,
                document.$id,
                {
                    Movie_id: movie.id,
                    title: movie.title,
                    Poster_URL: movie.poster_path
                        ? `${TMDB_CONFIG.image_base_url}${movie.poster_path}`
                        : "",
                }
            );

            return database.incrementDocumentAttribute<SearchCountDocument>(
                DATABASE_ID,
                COLLECTION_ID,
                document.$id,
                "count",
                1
            );
        }

        return database.createDocument<SearchCountDocument>(
            DATABASE_ID,
            COLLECTION_ID,
            ID.unique(),
            {
                searchterm,
                Movie_id: movie.id,
                title: movie.title,
                count: 1,
                Poster_URL: movie.poster_path
                    ? `${TMDB_CONFIG.image_base_url}${movie.poster_path}`
                    : "",
            }
        );
    } catch (error) {
        console.warn('Failed to update search count:', error);
        return null;
    }
};
export const getTrendingSearches = async () : Promise<TrendingMovie[]> => {
    if (!database) {
        console.warn('Appwrite not initialized, returning empty trending list');
        return [];
    }

    try {
        const result = await database.listDocuments<SearchCountDocument>(
            DATABASE_ID,
            COLLECTION_ID,
            [Query.orderDesc("count"), Query.limit(5)]
        );
        return result.documents as unknown as TrendingMovie[];
    }
    catch (error) {
        console.warn('Failed to get trending searches:', error);
        return [];
    }
}
export const searchcountry = updateSearchCount;
export const gettrendingsearches = getTrendingSearches;
