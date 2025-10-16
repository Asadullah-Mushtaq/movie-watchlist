import { useState } from "react";

export default function AddMovieForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [type, setType] = useState("movies"); // 'movies' | 'shows'

  function handleSubmit(e) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    onAdd({ title: t, year, type });
    setTitle("");
    setYear("");
    setType("movies");
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Add to {type === "movies" ? "Movies" : "Shows"}</h2>
      <div className="row gap">
        <div className="field grow">
          <label htmlFor="title">Title</label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Spider-Man: Homecoming" />
        </div>
        <div className="field">
          <label htmlFor="year">Year</label>
          <input id="year" value={year} onChange={(e) => setYear(e.target.value)} placeholder="YYYY (optional)" />
        </div>
        <div className="field">
          <label htmlFor="type">Type</label>
          <select id="type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="movies">Movie</option>
            <option value="shows">Show</option>
          </select>
        </div>
        <button className="btn primary" type="submit">Add</button>
      </div>
    </form>
  );
}
