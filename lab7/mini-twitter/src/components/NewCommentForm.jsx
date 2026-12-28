import { useState } from 'react';

const NewCommentForm = ({ onCreateComment }) => {
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    onCreateComment({ comment: comment.trim(), author: 'Philopatir' });
    setComment('');
  };

  return (
    <form className="panel-card" onSubmit={handleSubmit}>
      <h3>Add a Comment</h3>
      <div className="form-group">
        <label htmlFor="comment-input">Your Reply</label>
        <textarea
          id="comment-input"
          className="form-textarea"
          placeholder="Write your comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn-primary">
        Add Comment
      </button>
    </form>
  );
};

export default NewCommentForm;
