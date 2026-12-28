import { useState, useEffect } from 'react';
import PostList from './components/PostList';
import NewPostForm from './components/NewPostForm';
import SinglePostView from './components/SinglePostView';
import NewCommentForm from './components/NewCommentForm';
import {
  getAllPosts,
  getPostDetails,
  createNewPost,
  updatePost,
  deletePost,
  createNewComment,
} from './api/api';

const App = () => {
  const [view, setView] = useState('LIST_VIEW');
  const [posts, setPosts] = useState([]);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [error, setError] = useState('');

  const refreshPosts = async () => {
    try {
      setError('');
      const data = await getAllPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message || 'Failed to load posts');
    }
  };

  useEffect(() => {
    refreshPosts();
  }, []);

  const handleSelectPost = async (postId) => {
    setSelectedPostId(postId);
    setView('DETAIL_VIEW');
    setSelectedPost(null);
    setComments([]);
    try {
      setError('');
      const { post, comments: fetchedComments } = await getPostDetails(postId);
      setSelectedPost(post);
      setComments(fetchedComments);
    } catch (err) {
      setError(err.message || 'Failed to load post details');
    }
  };

  const handleBackToList = () => {
    setView('LIST_VIEW');
    setSelectedPostId(null);
    setSelectedPost(null);
    setComments([]);
  };

  const handleCreatePost = async (newPostData) => {
    try {
      setError('');
      await createNewPost(newPostData);
      await refreshPosts();
    } catch (err) {
      setError(err.message || 'Failed to create post');
    }
  };

  const handleUpdatePost = async (postId, updatedData) => {
    try {
      setError('');
      await updatePost(postId, updatedData);
      await refreshPosts();
    } catch (err) {
      setError(err.message || 'Failed to update post');
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      setError('');
      await deletePost(postId);
      await refreshPosts();
    } catch (err) {
      setError(err.message || 'Failed to delete post');
    }
  };

  const handleCreateComment = async (newCommentData) => {
    if (!selectedPostId) return;
    try {
      setError('');
      await createNewComment(selectedPostId, newCommentData);
      const { post, comments: fetchedComments } = await getPostDetails(selectedPostId);
      setSelectedPost(post);
      setComments(fetchedComments);
    } catch (err) {
      setError(err.message || 'Failed to create comment');
    }
  };

  return (
    <div className="app-container">
      <header className="topbar">
        <div className="brand-group">
          <div className="brand-logo" aria-hidden="true">🐦</div>
          <div>
            <h1>Mini-Twitter</h1>
            <p className="topbar-sub">CSE343 Web Development — Lab 7 (REST API &amp; Async/Await)</p>
          </div>
        </div>
        <div className="api-badge">
          <span className="api-dot" />
          Connected to Mock REST API
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      {view === 'LIST_VIEW' ? (
        <div className="feed-layout">
          <NewPostForm onCreatePost={handleCreatePost} />
          <PostList
            posts={posts}
            onSelectPost={handleSelectPost}
            onUpdatePost={handleUpdatePost}
            onDeletePost={handleDeletePost}
          />
        </div>
      ) : (
        <>
          <button type="button" className="btn-back" onClick={handleBackToList}>
            ← Back to Posts
          </button>
          <div className="detail-layout">
            <SinglePostView post={selectedPost} comments={comments} />
            <NewCommentForm onCreateComment={handleCreateComment} />
          </div>
        </>
      )}
    </div>
  );
};

export default App;
