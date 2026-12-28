import { useState } from 'react';

const NewPostForm = ({ onCreatePost }) => {
  const [name, setName] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;
    onCreatePost({ name: name.trim(), content: content.trim() });
    setName('');
    setContent('');
  };

  return (
    <form className="panel-card" onSubmit={handleSubmit}>
      <h3>Create a New Post</h3>
      <div className="form-group">
        <label htmlFor="post-title">Post Title</label>
        <input
          id="post-title"
          className="form-input"
          type="text"
          placeholder="Title"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="post-content">Message</label>
        <textarea
          id="post-content"
          className="form-textarea"
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn-primary">
        Post
      </button>
    </form>
  );
};

export default NewPostForm;
