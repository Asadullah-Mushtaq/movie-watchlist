import MovieCard from "./MovieCard.jsx";

export default function MovieList({ movies, onToggleWatched, onSetRating, onDelete }) {
  if (movies.length === 0) return <p className="muted">No movies yet. Add some!</p>;

  return (
    <section className="grid">
      {movies.map((m) => (
        <MovieCard
          key={m.id}
          movie={m}
          onToggleWatched={() => onToggleWatched(m.id)}
          onSetRating={(r) => onSetRating(m.id, r)}
          onDelete={() => onDelete(m.id)}
        />
      ))}
    </section>
  );
}
