import { useEffect, useState } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";
import SummaryBar from "./components/SummaryBar";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";
import { searchMovies, toWatchlistMovie } from "./api/tmdb";
import initialMovies from "./data/movies";

export default function App() {
  const [movies, setMovies] = useState(() => {
    const savedMovies = localStorage.getItem("movies");
    return savedMovies ? JSON.parse(savedMovies) : initialMovies;
  });
  const [filter, setFilter] = useState(() => {
    return localStorage.getItem("filter") || "all";
  });
  const [results, setResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!searchTerm) return undefined;

    let isCancelled = false;
    setResults([]);

    async function fetchResults() {
      setIsLoading(true);
      setError(null);

      try {
        const searchedMovies = await searchMovies(searchTerm);
        if (!isCancelled) setResults(searchedMovies);
      } catch {
        if (!isCancelled) setError("Failed to fetch movies. Try again.");
      } finally {
        if (!isCancelled) setIsLoading(false);
      }
    }

    fetchResults();

    return () => {
      isCancelled = true;
    };
  }, [searchTerm]);

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  useEffect(() => {
    document.title = `Movie Watchlist (${movies.length})`;
  }, [movies.length]);

  useEffect(() => {
    localStorage.setItem("filter", filter);
  }, [filter]);

  const visibleMovies = movies.filter((movie) => {
    if (filter === "watched") return movie.watched;
    if (filter === "unwatched") return !movie.watched;
    return true;
  });

  function handleToggleWatched(id) {
    setMovies((currentMovies) =>
      currentMovies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    );
  }

  function handleDeleteMovie(id) {
    setMovies((currentMovies) =>
      currentMovies.filter((movie) => movie.id !== id),
    );
  }

  function handleAddMovie(newMovie) {
    setMovies((currentMovies) => [...currentMovies, newMovie]);
  }

  function handleAddFromSearch(tmdbMovie) {
    setMovies((currentMovies) => {
      if (currentMovies.some((movie) => movie.id === tmdbMovie.id)) {
        return currentMovies;
      }

      return [...currentMovies, toWatchlistMovie(tmdbMovie)];
    });
  }

  function handleClearAll() {
    if (confirm("Clear your entire watchlist? This cannot be undone.")) {
      setMovies([]);
    }
  }

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">My Watchlist</h1>
        <p className="opacity-70">
          A collection of movies I've watched and want to watch.
        </p>
      </div>
      <SearchBar onSearch={setSearchTerm} />
      <SearchResults
        results={results}
        onAdd={handleAddFromSearch}
        isLoading={isLoading}
        error={error}
      />
      <hr className="my-6" />
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <SummaryBar movies={movies} />
        <button className="btn btn-error btn-sm" onClick={handleClearAll} type="button">
          Clear All
        </button>
      </div>
      <AddMovieForm onAddMovie={handleAddMovie} />
      <div className="mb-8 flex justify-end">
        <FilterBar currentFilter={filter} onChangeFilter={setFilter} />
      </div>
      <MovieList
        movies={visibleMovies}
        onToggleWatched={handleToggleWatched}
        onDelete={handleDeleteMovie}
      />
    </Layout>
  );
}
