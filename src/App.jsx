import { useState } from "react";
import Header from "./components/Header.jsx";
import FilterBar from "./components/FilterBar.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";
import MovieList from "./components/MovieList.jsx";

// Collections are grouped by streaming service, then by 'movies' and 'shows'
const initialCollections = {
  Netflix: {
    movies: [
      { id: crypto.randomUUID(), title: "Scarface", year: 1983, rating: 5, watched: true },
      { id: crypto.randomUUID(), title: "War 2", year: 2025, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Spy Game", year: 2001, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "The Gray Man", year: 2022, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Jigra", year: 2024, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Race 3", year: 2018, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Venom (All Parts)", year: "", rating: 0, watched: false },
    ],
    shows: [
      { id: crypto.randomUUID(), title: "Black Doves", year: "", rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Monster: The Ed Gein Story", year: "", rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Too Hot To Handle", year: "", rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "The Lincoln Lawyer", year: "", rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Money Heist", year: "", rating: 5, watched: true },
      { id: crypto.randomUUID(), title: "Peaky Blinders", year: "", rating: 5, watched: true },
    ],
  },

  "Prime Video": {
    movies: [
      { id: crypto.randomUUID(), title: "Heads of State", year: 2024, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Impulse", year: 2008, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Ballerina (From the World of John Wick)", year: 2024, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Play Dirty", year: 2024, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "A Working Man", year: 2023, rating: 0, watched: false },
    ],
    shows: [
      { id: crypto.randomUUID(), title: "Fakes", year: "", rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Do You Wanna Partner", year: "", rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Citadel", year: 2023, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "We Were Liars", year: 2025, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "The Summer I Turned Pretty", year: 2022, rating: 0, watched: false },
    ],
  },

  "Disney+": {
    movies: [
      // Marvel is huge; here are starters—tell me and I’ll bulk-add the full list next
      { id: crypto.randomUUID(), title: "Iron Man", year: 2008, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Captain America: The Winter Soldier", year: 2014, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Avengers: Infinity War", year: 2018, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Avengers: Endgame", year: 2019, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Black Panther", year: 2018, rating: 0, watched: false },
    ],
    shows: [
      { id: crypto.randomUUID(), title: "Loki", year: 2021, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "WandaVision", year: 2021, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "The Falcon and the Winter Soldier", year: 2021, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Hawkeye", year: 2021, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Moon Knight", year: 2022, rating: 0, watched: false },
    ],
  },

  "Apple TV+": {
    movies: [
      { id: crypto.randomUUID(), title: "The Gorge", year: 2025, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "The Family Plan", year: 2023, rating: 0, watched: false },
    ],
    shows: [
      { id: crypto.randomUUID(), title: "SEE", year: 2019, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Hijack", year: 2023, rating: 0, watched: false },
      { id: crypto.randomUUID(), title: "Severance", year: 2022, rating: 0, watched: false },
    ],
  },
};

export default function App() {
  const [collections, setCollections] = useState(initialCollections);
  const [activeTab, setActiveTab] = useState("Netflix");
  const [statusFilter, setStatusFilter] = useState("all"); // all | watched | unwatched

  // Add a new item to the current tab and selected type (movie/show)
  function handleAdd({ title, year, type }) {
    setCollections(prev => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        [type]: [
          { id: crypto.randomUUID(), title, year: year ? Number(year) : "", rating: 0, watched: false },
          ...prev[activeTab][type],
        ],
      },
    }));
  }

  function handleToggleWatched(type, id) {
    setCollections(prev => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        [type]: prev[activeTab][type].map(m => (m.id === id ? { ...m, watched: !m.watched } : m)),
      },
    }));
  }

  function handleSetRating(type, id, rating) {
    setCollections(prev => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        [type]: prev[activeTab][type].map(m => (m.id === id ? { ...m, rating } : m)),
      },
    }));
  }

  function handleDelete(type, id) {
    setCollections(prev => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        [type]: prev[activeTab][type].filter(m => m.id !== id),
      },
    }));
  }

  const current = collections[activeTab];
  const filteredMovies = current.movies.filter(m =>
    statusFilter === "all" ? true : statusFilter === "watched" ? m.watched : !m.watched
  );
  const filteredShows = current.shows.filter(m =>
    statusFilter === "all" ? true : statusFilter === "watched" ? m.watched : !m.watched
  );

  return (
    <div className="container">
      <Header />

      {/* Streaming service tabs */}
      <div className="row gap" style={{ marginBottom: 16 }}>
        {Object.keys(collections).map(service => (
          <button
            key={service}
            className={`btn ${activeTab === service ? "primary" : ""}`}
            onClick={() => setActiveTab(service)}
          >
            {service}
          </button>
        ))}
      </div>

      <FilterBar statusFilter={statusFilter} onChangeStatus={setStatusFilter} />

      {/* Add form with type (movie/show) */}
      <AddMovieForm onAdd={handleAdd} />

      {/* Movies Section */}
      <h2 style={{ marginTop: 12 }}>🎞️ Movies — {activeTab}</h2>
      <MovieList
        movies={filteredMovies}
        onToggleWatched={(id) => handleToggleWatched("movies", id)}
        onSetRating={(id, r) => handleSetRating("movies", id, r)}
        onDelete={(id) => handleDelete("movies", id)}
      />

      {/* Shows Section */}
      <h2 style={{ marginTop: 24 }}>📺 Shows — {activeTab}</h2>
      <MovieList
        movies={filteredShows}
        onToggleWatched={(id) => handleToggleWatched("shows", id)}
        onSetRating={(id, r) => handleSetRating("shows", id, r)}
        onDelete={(id) => handleDelete("shows", id)}
      />
    </div>
  );
}
