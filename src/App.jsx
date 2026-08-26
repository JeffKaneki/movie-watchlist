import { useState } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";
import SummaryBar from "./components/SummaryBar";
import initialMovies from "./data/movies";

export default function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [filter, setFilter] = useState("all");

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

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">My Watchlist</h1>
        <p className="opacity-70">
          A collection of movies I've watched and want to watch.
        </p>
      </div>
      <SummaryBar movies={movies} />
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
