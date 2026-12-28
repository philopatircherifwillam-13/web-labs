import { useState } from 'react';
import MovieForm from './components/MovieForm';
import MovieList from './components/MovieList';
import './App.css';

const INITIAL_MOVIES = [
  {
    id: 1,
    title: 'Inception',
    rating: 5,
    review: 'Mind-bending sci-fi heist with brilliant layered storytelling and an unforgettable score by Hans Zimmer.',
  },
  {
    id: 2,
    title: 'Interstellar',
    rating: 5,
    review: 'An emotional journey through space and time with breathtaking visuals and heartfelt performances.',
  },
  {
    id: 3,
    title: 'The Dark Knight',
    rating: 4,
    review: 'Gripping superhero crime drama anchored by iconic performances and tense, practical action scenes.',
  },
];

function App() {
  const [movies, setMovies] = useState(INITIAL_MOVIES);

  const handleAddMovie = ({ title, review, rating }) => {
    const newMovie = {
      id: Date.now(),
      title,
      review,
      rating,
    };
    setMovies((prev) => [newMovie, ...prev]);
  };

  const handleRemoveMovie = (id) => {
    setMovies((prev) => prev.filter((movie) => movie.id !== id));
  };

  const handleUpdateReview = (id, updatedReview) => {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, review: updatedReview } : movie
      )
    );
  };

  const averageRating =
    movies.length > 0
      ? (movies.reduce((sum, movie) => sum + movie.rating, 0) / movies.length).toFixed(1)
      : '0.0';

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">🎞️</div>
          <div>
            <h1>Movies Watch List</h1>
            <p>CSE343 Web Development — Lab 5 (Intro to React)</p>
          </div>
        </div>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-value">{movies.length}</div>
            <div className="stat-label">Movies Watched</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{averageRating} ⭐</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>
      </header>

      <main className="workspace">
        <MovieForm onAddMovie={handleAddMovie} />
        <MovieList
          movies={movies}
          onRemove={handleRemoveMovie}
          onUpdateReview={handleUpdateReview}
        />
      </main>
    </div>
  );
}

export default App;
