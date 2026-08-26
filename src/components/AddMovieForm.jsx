import { useState } from "react";

export default function AddMovieForm({ onAddMovie }) {
  const [title, setTitle] = useState("");
  const [poster, setPoster] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState(5);

  function handleSubmit(event) {
    event.preventDefault();
    onAddMovie({
      id: Date.now(),
      title: title.trim(),
      poster: poster.trim(),
      genre: genre.trim(),
      year: Number(year),
      rating: Number(rating),
      watched: false,
    });
    setTitle("");
    setPoster("");
    setGenre("");
    setYear("");
    setRating(5);
  }

  return (
    <section className="mb-8 rounded-box bg-base-100 p-6 shadow-md">
      <h2 className="mb-4 text-xl font-bold">Add a movie</h2>
      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <input className="input input-bordered" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Title" required />
        <input className="input input-bordered" value={poster} onChange={(event) => setPoster(event.target.value)} placeholder="Poster URL" type="url" required />
        <input className="input input-bordered" value={genre} onChange={(event) => setGenre(event.target.value)} placeholder="Genre" required />
        <input className="input input-bordered" value={year} onChange={(event) => setYear(event.target.value)} placeholder="Year" type="number" min="1888" required />
        <label className="flex items-center gap-3">
          <span className="whitespace-nowrap">Rating: {rating}</span>
          <input className="range range-primary" value={rating} onChange={(event) => setRating(event.target.value)} type="range" min="1" max="10" step="0.1" />
        </label>
        <button className="btn btn-primary md:col-span-2 lg:col-span-5" type="submit">Add Movie</button>
      </form>
    </section>
  );
}
