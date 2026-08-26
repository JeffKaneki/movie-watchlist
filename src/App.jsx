import { useState } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import movies from "./data/movies";

export default function App() {
  const [movieList, setMovieList] = useState(movies);
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState({
    title: "",
    poster: "",
    year: "",
    genre: "",
    rating: "",
  });

  const watchedCount = movieList.filter((movie) => movie.watched).length;
  const filteredMovies = movieList.filter((movie) => {
    if (filter === "watched") return movie.watched;
    if (filter === "unwatched") return !movie.watched;
    return true;
  });

  function handleFormChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  function handleAddMovie(event) {
    event.preventDefault();
    const newMovie = {
      id: Date.now(),
      title: form.title.trim(),
      poster: form.poster.trim(),
      year: Number(form.year),
      genre: form.genre.trim(),
      rating: Number(form.rating),
      watched: false,
    };

    setMovieList((currentMovies) => [...currentMovies, newMovie]);
    setForm({ title: "", poster: "", year: "", genre: "", rating: "" });
  }

  function toggleWatched(movieId) {
    setMovieList((currentMovies) =>
      currentMovies.map((movie) =>
        movie.id === movieId ? { ...movie, watched: !movie.watched } : movie,
      ),
    );
  }

  function deleteMovie(movieId) {
    setMovieList((currentMovies) =>
      currentMovies.filter((movie) => movie.id !== movieId),
    );
  }

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">My Watchlist</h1>
        <p className="opacity-70">
          A collection of movies I've watched and want to watch.
        </p>
      </div>
      <section className="mb-8 rounded-box bg-base-100 p-6 shadow-md">
        <h2 className="mb-4 text-xl font-bold">Add a movie</h2>
        <form onSubmit={handleAddMovie} className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <input className="input input-bordered" name="title" value={form.title} onChange={handleFormChange} placeholder="Title" required />
          <input className="input input-bordered" name="poster" value={form.poster} onChange={handleFormChange} placeholder="Poster URL" type="url" required />
          <input className="input input-bordered" name="year" value={form.year} onChange={handleFormChange} placeholder="Year" type="number" min="1888" required />
          <input className="input input-bordered" name="genre" value={form.genre} onChange={handleFormChange} placeholder="Genre" required />
          <input className="input input-bordered" name="rating" value={form.rating} onChange={handleFormChange} placeholder="Rating" type="number" min="0" max="10" step="0.1" required />
          <button className="btn btn-primary md:col-span-2 lg:col-span-5" type="submit">Add Movie</button>
        </form>
      </section>

      <section className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="stats stats-vertical shadow sm:stats-horizontal">
          <div className="stat"><div className="stat-title">Total</div><div className="stat-value text-2xl">{movieList.length}</div></div>
          <div className="stat"><div className="stat-title">Watched</div><div className="stat-value text-2xl text-success">{watchedCount}</div></div>
          <div className="stat"><div className="stat-title">Unwatched</div><div className="stat-value text-2xl">{movieList.length - watchedCount}</div></div>
        </div>
        <div className="join">
          {["all", "watched", "unwatched"].map((option) => (
            <button key={option} className={`btn join-item ${filter === option ? "btn-primary" : "btn-ghost"}`} onClick={() => setFilter(option)} type="button">
              {option[0].toUpperCase() + option.slice(1)}
            </button>
          ))}
        </div>
      </section>

      <MovieList movies={filteredMovies} onToggleWatched={toggleWatched} onDelete={deleteMovie} />
    </Layout>
  );
}
