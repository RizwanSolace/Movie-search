export const API_KEY = process.env.EXPO_PUBLIC_API_KEY ?? process.env.API_KEY
export const TMDB_CONFIG = {
    base_url: "https://api.themoviedb.org/3",
    image_base_url: "https://image.tmdb.org/t/p/w500",
    API_KEY: API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${API_KEY}`
    }
}
export const fetchMovies = async ({query}: { query: string }): Promise<Movie[]> => {
    const endpoint = query?`${TMDB_CONFIG.base_url}/search/movie?query=${encodeURIComponent(query)}`: `${TMDB_CONFIG.base_url}/discover/movie?sort_by=popularity.desc`;
    try {
        const response = await fetch(endpoint, {
            method: 'GET',
            headers: TMDB_CONFIG.headers
        });
        const data = await response.json();
        return data.results;
    }
    catch (error) {
        console.error("Error fetching movies:", error);
        throw error;
    }
}
// const url = 'https://api.themoviedb.org/3/authentication';
// const options = {
//   method: 'GET',
//   headers: {
//     accept: 'application/json',
//     Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NTlkOWFlNWI1YzZhODYyNzk0ZGZkNzdkY2JkNzA5ZSIsIm5iZiI6MTc0OTU2NTA2MC41NCwic3ViIjoiNjg0ODNlODRmYzYzMDBkN2IzM2ZjZWRkIiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.rJ9GzJYeQHnuIs8KIzAbosc9cQ6kMK5jwlHSQ10N-SM'
//   }
// };

// fetch(url, options)
//   .then(res => res.json())
//   .then(json => console.log(json))
//   .catch(err => console.error(err));
