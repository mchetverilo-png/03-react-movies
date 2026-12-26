import axios from "axios";
import type { Movie } from "../types/movie";

interface MoviesHttpResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const tmdbApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

export async function fetchMovies(searchQuery: string): Promise<Movie[]> {
  const { data } = await tmdbApi.get<MoviesHttpResponse>("/search/movie", {
    params: {
      query: searchQuery,
      include_adult: false,
      language: "en-US",
      page: 1,
    },
  });

  return data.results;
}
