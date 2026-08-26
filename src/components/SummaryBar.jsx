export default function SummaryBar({ movies }) {
  const watchedCount = movies.filter((movie) => movie.watched).length;
  const unwatchedCount = movies.filter((movie) => !movie.watched).length;

  return (
    <div className="stats stats-vertical mb-8 w-full shadow sm:stats-horizontal">
      <div className="stat">
        <div className="stat-title">Total</div>
        <div className="stat-value text-2xl">{movies.length}</div>
      </div>
      <div className="stat">
        <div className="stat-title">Watched</div>
        <div className="stat-value text-2xl text-success">{watchedCount}</div>
      </div>
      <div className="stat">
        <div className="stat-title">Unwatched</div>
        <div className="stat-value text-2xl">{unwatchedCount}</div>
      </div>
    </div>
  );
}
