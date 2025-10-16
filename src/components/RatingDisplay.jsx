export default function RatingDisplay({ rating = 0, onRate }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="rating row gap" role="radiogroup" aria-label="Rating">
      {stars.map((n) => (
        <button
          key={n}
          className={`star-btn ${rating >= n ? "filled" : ""}`}
          title={`Rate ${n}`}
          onClick={() => onRate(n)}
        >
          ★
        </button>
      ))}
    </div>
  );
}
