import { Client, Databases, ID, Models, Query } from 'react-native-appwrite';
import { TMDB_CONFIG } from './api';

export const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID || "";
export const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID || "";
export const PROJECT_ID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || "";
const client = new Client()
    .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || "")
    .setProject(PROJECT_ID);
const database = new Databases(client);

type SearchCountDocument = Models.Document & TrendingMovie;

export const updateSearchCount = async (query: string, movie?: Movie) => {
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
    } catch {
        return null;
    }
};

export const searchcountry = updateSearchCount;
