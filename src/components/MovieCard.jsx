import RatingDisplay from "./RatingDisplay.jsx";
import WatchStatusToggle from "./WatchStatusToggle.jsx";

export default function MovieCard({ movie, onToggleWatched, onSetRating, onDelete }) {
  return (
    <article
  className={`card ${
    movie.rating >= 4
      ? "glow"
      : movie.rating > 0 && movie.rating <= 2
      ? "low-rated"
      : ""
  }`}
>

      <div className="row space-between">
        <span className={`badge ${movie.watched ? "" : "muted"}`}>
          {movie.watched ? "watched" : "unwatched"}
        </span>
        <div className="row gap">
          <button className="btn danger" title="Delete" onClick={onDelete}>🗑</button>
        </div>
      </div>

      <h3 className="movie-title">
        {movie.title} {movie.year ? <span className="muted">({movie.year})</span> : null}
      </h3>

      <RatingDisplay rating={movie.rating} onRate={onSetRating} />
      <WatchStatusToggle watched={movie.watched} onToggle={onToggleWatched} />
    </article>
  );
}
