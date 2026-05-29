import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const STORAGE_KEY = "movieverse.savedMovies";

let cachedSavedMovies: SavedMovie[] = [];
let hydrated = false;
let hydrationPromise: Promise<SavedMovie[]> | null = null;

const listeners = new Set<() => void>();

const emitChange = () => {
  listeners.forEach((listener) => listener());
};

const parseSavedMovies = (savedMovies: string | null): SavedMovie[] => {
  if (!savedMovies) {
    return [];
  }

  try {
    return JSON.parse(savedMovies) as SavedMovie[];
  } catch {
    return [];
  }
};

export const hydrateSavedMovies = async () => {
  if (hydrated) {
    return cachedSavedMovies;
  }

  if (hydrationPromise) {
    return hydrationPromise;
  }

  hydrationPromise = AsyncStorage.getItem(STORAGE_KEY)
    .then((savedMovies) => {
      cachedSavedMovies = parseSavedMovies(savedMovies);
      hydrated = true;
      emitChange();
      return cachedSavedMovies;
    })
    .finally(() => {
      hydrationPromise = null;
    });

  return hydrationPromise;
};

export const getSavedMovies = () => cachedSavedMovies;

const writeSavedMovies = async (movies: SavedMovie[]) => {
  cachedSavedMovies = movies;
  emitChange();
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
};

const subscribeToSavedMovies = (listener: () => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

export const useSavedMovies = () => {
  const [savedMovies, setSavedMovies] = useState(getSavedMovies);

  useEffect(() => {
    const updateSavedMovies = () => setSavedMovies(getSavedMovies());
    const unsubscribe = subscribeToSavedMovies(updateSavedMovies);

    hydrateSavedMovies();

    return unsubscribe;
  }, []);

  return savedMovies;
};

export const isMovieSaved = (movieId: number) =>
  getSavedMovies().some((movie) => movie.id === movieId);

export const useIsMovieSaved = (movieId: number | undefined) =>
  useSavedMovies().some((movie) => movie.id === movieId);

export const saveMovie = async (movie: MovieDetails) => {
  await hydrateSavedMovies();

  const savedMovie: SavedMovie = {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
  };

  const nextSavedMovies = [
    savedMovie,
    ...cachedSavedMovies.filter((saved) => saved.id !== movie.id),
  ];

  await writeSavedMovies(nextSavedMovies);
  return nextSavedMovies;
};

export const removeSavedMovie = async (movieId: number) => {
  await hydrateSavedMovies();

  const nextSavedMovies = cachedSavedMovies.filter((movie) => movie.id !== movieId);
  await writeSavedMovies(nextSavedMovies);
  return nextSavedMovies;
};
