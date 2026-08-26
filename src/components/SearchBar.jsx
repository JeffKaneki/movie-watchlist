import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (trimmedQuery) {
      onSearch(trimmedQuery);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="my-4 flex gap-2">
      <input
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search TMDB for movies..."
        className="input input-bordered flex-1"
        aria-label="Search TMDB for movies"
      />
      <button type="submit" className="btn btn-primary">
        Search
      </button>
    </form>
  );
}
