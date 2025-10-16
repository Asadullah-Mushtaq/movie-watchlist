export default function WatchStatusToggle({ watched, onToggle }) {
  return (
    <button className="btn" onClick={onToggle} title="Toggle watched">
      {watched ? "Mark Unwatched" : "Mark Watched"}
    </button>
  );
}
