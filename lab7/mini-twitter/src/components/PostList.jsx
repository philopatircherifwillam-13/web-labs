import { useState } from 'react';

const PostList = ({ posts, onSelectPost, onUpdatePost, onDeletePost }) => {
  const [editingId, setEditingId] = useState(null);
  const [draftName, setDraftName] = useState('');
  const [draftContent, setDraftContent] = useState('');

  const startEdit = (e, post) => {
    e.stopPropagation();
    setEditingId(post.id);
    setDraftName(post.name);
    setDraftContent(post.content);
  };

  const saveEdit = async (e, postId) => {
    e.stopPropagation();
    if (!draftName.trim() || !draftContent.trim()) return;
    await onUpdatePost(postId, {
      name: draftName.trim(),
      content: draftContent.trim(),
    });
    setEditingId(null);
  };

  return (
    <div className="posts-column">
      <div className="posts-header">
        <h2>Posts Feed</h2>
        <span className="posts-count">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'}
        </span>
      </div>

      {posts.length === 0 ? (
        <div className="empty-msg">No posts yet. Create your first post on the left!</div>
      ) : (
        posts.map((post) => {
          const isEditing = editingId === post.id;
          return (
            <article
              key={post.id}
              className="post-card"
              onClick={() => !isEditing && onSelectPost(post.id)}
            >
              {isEditing ? (
                <div className="edit-inline" onClick={(e) => e.stopPropagation()}>
                  <input
                    className="form-input"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    aria-label="Edit post title"
                  />
                  <textarea
                    className="form-textarea"
                    value={draftContent}
                    onChange={(e) => setDraftContent(e.target.value)}
                    aria-label="Edit post content"
                  />
                  <div className="action-btns">
                    <button
                      type="button"
                      className="btn-sm save"
                      onClick={(e) => saveEdit(e, post.id)}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      className="btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingId(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="post-card-header">
                    <div className="post-author-row">
                      <div className="avatar">
                        {(post.name || 'P').charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3>{post.name}</h3>
                        <span className="post-meta">Post #{post.id}</span>
                      </div>
                    </div>
                  </div>
                  <p>{post.content}</p>
                  <div className="post-footer">
                    <span className="open-thread-hint">Click to view comments →</span>
                    <div className="action-btns" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className="btn-sm"
                        onClick={(e) => startEdit(e, post)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-sm danger"
                        onClick={() => onDeletePost(post.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </>
              )}
            </article>
          );
        })
      )}
    </div>
  );
};

export default PostList;
