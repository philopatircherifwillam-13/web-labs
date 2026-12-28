import MovieCard from './MovieCard';

function MovieList({ movies, onRemove, onUpdateReview }) {
  return (
    <section className="list-panel">
      <div className="list-header">
        <h2>Watched Movies</h2>
        <span className="count-pill">
          {movies.length} {movies.length === 1 ? 'movie' : 'movies'}
        </span>
      </div>

      {movies.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">🍿</div>
          <p>Your watch list is empty. Add your first movie from the form!</p>
        </div>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onRemove={onRemove}
              onUpdateReview={onUpdateReview}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieList;
