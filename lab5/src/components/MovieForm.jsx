import { useState } from 'react';

function MovieForm({ onAddMovie }) {
  const [title, setTitle] = useState('');
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(5);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedReview = review.trim();
    if (!trimmedTitle || !trimmedReview) return;

    onAddMovie({
      title: trimmedTitle,
      review: trimmedReview,
      rating,
    });

    setTitle('');
    setReview('');
    setRating(5);
  };

  return (
    <section className="form-panel">
      <h2>🎬 Add a Watched Movie</h2>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="movie-title">Movie Title</label>
          <input
            id="movie-title"
            type="text"
            placeholder="e.g. Dune: Part Two"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label>Star Rating (1–5)</label>
          <div className="star-picker" role="group" aria-label="Star rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                className={`star-btn ${value <= rating ? 'active' : ''}`}
                onClick={() => setRating(value)}
                aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
              >
                {value <= rating ? '⭐' : '☆'}
              </button>
            ))}
          </div>
          <div className="rating-preview">
            <span className="rating-preview-stars">{'⭐'.repeat(rating)}</span>
            <span className="rating-preview-text">{rating} / 5 Stars</span>
          </div>
        </div>

        <div className="field">
          <label htmlFor="movie-review">Comment Review</label>
          <textarea
            id="movie-review"
            placeholder="Share your thoughts about this movie..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-primary">
          + Add to Watch List
        </button>
      </form>
    </section>
  );
}

export default MovieForm;
