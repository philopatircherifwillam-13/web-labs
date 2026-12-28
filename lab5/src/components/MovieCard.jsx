import { useState } from 'react';

function MovieCard({ movie, onRemove, onUpdateReview }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftReview, setDraftReview] = useState(movie.review);

  const handleSave = () => {
    const trimmed = draftReview.trim();
    if (!trimmed) return;
    onUpdateReview(movie.id, trimmed);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraftReview(movie.review);
    setIsEditing(false);
  };

  return (
    <article className="movie-card">
      <div className="movie-card-top">
        <div>
          <h3 className="movie-title">{movie.title}</h3>
          <div className="movie-rating">
            <span className="movie-stars" aria-label={`${movie.rating} out of 5 stars`}>
              {'⭐'.repeat(movie.rating)}
            </span>
            <span className="movie-score">{movie.rating}/5</span>
          </div>
        </div>
      </div>

      {isEditing ? (
        <div className="edit-review-box">
          <textarea
            value={draftReview}
            onChange={(e) => setDraftReview(e.target.value)}
            aria-label={`Edit review for ${movie.title}`}
          />
          <div className="edit-actions">
            <button type="button" className="btn-save" onClick={handleSave}>
              Save Review
            </button>
            <button type="button" className="btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="movie-review">
          <span className="movie-review-label">Review Comment</span>
          <p>{movie.review}</p>
        </div>
      )}

      <div className="card-actions">
        {!isEditing && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setDraftReview(movie.review);
              setIsEditing(true);
            }}
          >
            Edit Review
          </button>
        )}
        <button
          type="button"
          className="btn-danger"
          onClick={() => onRemove(movie.id)}
        >
          Remove
        </button>
      </div>
    </article>
  );
}

export default MovieCard;
