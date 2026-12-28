import CommentList from './CommentList';

const SinglePostView = ({ post, comments }) => {
  if (!post) {
    return <div className="panel-card">Loading post...</div>;
  }

  return (
    <article className="panel-card">
      <div className="post-author-row" style={{ marginBottom: '12px' }}>
        <div className="avatar">{(post.name || 'P').charAt(0).toUpperCase()}</div>
        <div>
          <h2 className="detail-post-title" style={{ marginBottom: 0 }}>
            {post.name}
          </h2>
          <span className="post-meta">Post #{post.id} · GET /posts/{post.id}</span>
        </div>
      </div>
      <div className="detail-post-content">
        <p>{post.content}</p>
      </div>
      <CommentList comments={comments} />
    </article>
  );
};

export default SinglePostView;
