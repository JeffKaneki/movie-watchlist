import MovieCard from "./MovieCard";

export default function MovieList({ movies, onToggleWatched, onDelete }) {
  if (movies.length === 0) {
    return <p className="py-12 text-center opacity-70">No movies in this filter.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          {...movie}
          onToggleWatched={onToggleWatched}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
