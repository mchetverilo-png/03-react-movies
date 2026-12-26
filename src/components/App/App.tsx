import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import styles from "./App.module.css";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const searchMovies = async (query: string): Promise<void> => {
    try {
      setMovies([]);
      setError(false);
      setLoading(true);

      const foundMovies = await fetchMovies(query);

      if (!foundMovies.length) {
        toast("No movies found for your request.");
      }

      setMovies(foundMovies);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (movie: Movie): void => setSelectedMovie(movie);
  const closeModal = (): void => setSelectedMovie(null);

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />
      {loading && <Loader />}
      {error && <ErrorMessage />}
      {!loading && !error && movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={openModal} />
      )}
      {selectedMovie !== null && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
      <Toaster />
    </div>
  );
}

export default App;
