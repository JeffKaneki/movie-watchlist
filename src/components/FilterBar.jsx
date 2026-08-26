export default function FilterBar({ currentFilter, onChangeFilter }) {
  return (
    <div className="join">
      {["all", "watched", "unwatched"].map((filter) => (
        <button
          key={filter}
          className={`btn join-item ${currentFilter === filter ? "btn-primary" : "btn-ghost"}`}
          onClick={() => onChangeFilter(filter)}
          type="button"
        >
          {filter[0].toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  );
}
