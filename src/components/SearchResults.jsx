import { getPosterUrl } from "../api/tmdb";

export default function SearchResults({ results, onAdd, isLoading, error }) {
  if (isLoading) {
    return <p className="py-8 text-center">Loading movies...</p>;
  }

  if (error) {
    return <p className="py-8 text-center text-error">{error}</p>;
  }

  if (results.length === 0) {
    return null;
  }

  return (
    <section className="my-4" aria-labelledby="search-results-heading">
      <h2 id="search-results-heading" className="mb-2 text-lg font-bold">
        Search Results
      </h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {results.map((movie) => (
          <article key={movie.id} className="card bg-base-200">
            <figure className="aspect-[2/3]">
              <img
                src={getPosterUrl(movie.poster_path)}
                alt={movie.title}
                className="h-full w-full object-cover"
              />
            </figure>
            <div className="card-body p-3">
              <h3 className="text-sm font-semibold">{movie.title}</h3>
              <p className="text-xs opacity-70">
                {movie.release_date?.slice(0, 4) || "N/A"} • ⭐ {movie.vote_average?.toFixed(1) || "—"}
              </p>
              <button
                className="btn btn-primary btn-xs mt-1"
                onClick={() => onAdd(movie)}
                type="button"
              >
                Add to Watchlist
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
