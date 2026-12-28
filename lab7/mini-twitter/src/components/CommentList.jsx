const CommentList = ({ comments }) => {
  return (
    <div className="comments-section">
      <h4>Comments ({comments ? comments.length : 0})</h4>
      {comments && comments.length > 0 ? (
        comments.map((comment, index) => (
          <div key={comment.id || index} className="comment-item">
            <div className="avatar">
              {(comment.author || 'U').charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="comment-author">{comment.author || 'Student'}</div>
              <p className="comment-text">{comment.comment}</p>
            </div>
          </div>
        ))
      ) : (
        <p className="empty-msg">No comments yet. Be the first to reply!</p>
      )}
    </div>
  );
};

export default CommentList;
