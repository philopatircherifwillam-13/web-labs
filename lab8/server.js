const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory storage using JavaScript arrays
let nextPostId = 3;
let nextCommentId = 3;

const posts = [
  {
    id: '1',
    name: 'Hello from Express!',
    title: 'Hello from Express!',
    content: 'This Mini-Twitter REST API runs on Node.js with Express.js and stores data in memory.',
    createdAt: '2026-12-26T09:30:00.000Z',
  },
  {
    id: '2',
    name: 'Event Loop & libuv',
    title: 'Event Loop & libuv',
    content: 'Node.js executes JavaScript on a single thread while delegating blocking I/O tasks to libuv.',
    createdAt: '2026-12-27T13:15:00.000Z',
  },
];

const comments = [
  {
    id: 'c1',
    postId: '1',
    author: 'Sara',
    comment: 'express.json() middleware makes parsing POST bodies effortless!',
    createdAt: '2026-12-26T10:00:00.000Z',
  },
  {
    id: 'c2',
    postId: '2',
    author: 'Omar',
    comment: 'Non-blocking I/O is why Node scales well for API servers.',
    createdAt: '2026-12-27T14:00:00.000Z',
  },
];

// GET /posts - Read all posts
app.get('/posts', (req, res) => {
  res.status(200).json(posts);
});

// GET /posts/:id - Read single post
app.get('/posts/:id', (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) {
    return res.status(404).json({ error: `Post with ID ${req.params.id} not found` });
  }
  res.status(200).json(post);
});

// POST /posts - Create a new post
app.post('/posts', (req, res) => {
  const titleOrName = req.body.name || req.body.title;
  const content = req.body.content;

  if (!titleOrName || !content) {
    return res.status(400).json({ error: 'Both title/name and content are required' });
  }

  const post = {
    id: String(nextPostId++),
    name: titleOrName,
    title: titleOrName,
    content,
    createdAt: new Date().toISOString(),
  };

  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  console.log(`Posts count: ${posts.length}`);

  res.status(201).json(post);
});

// PUT /posts/:id - Update an existing post
app.put('/posts/:id', (req, res) => {
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) {
    return res.status(404).json({ error: `Post with ID ${req.params.id} not found` });
  }

  const updatedTitle = req.body.name || req.body.title;
  if (updatedTitle !== undefined) {
    post.name = updatedTitle;
    post.title = updatedTitle;
  }
  if (req.body.content !== undefined) {
    post.content = req.body.content;
  }
  post.updatedAt = new Date().toISOString();

  res.status(200).json(post);
});

// DELETE /posts/:id - Delete a post and its comments
app.delete('/posts/:id', (req, res) => {
  const index = posts.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: `Post with ID ${req.params.id} not found` });
  }

  const [deleted] = posts.splice(index, 1);

  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === req.params.id) {
      comments.splice(i, 1);
    }
  }

  res.status(200).json({ message: 'Post deleted successfully', deleted });
});

// GET /posts/:id/comments - Read comments for a post
app.get('/posts/:id/comments', (req, res) => {
  const postExists = posts.some((p) => p.id === req.params.id);
  if (!postExists) {
    return res.status(404).json({ error: `Post with ID ${req.params.id} not found` });
  }

  const postComments = comments.filter((c) => c.postId === req.params.id);
  res.status(200).json(postComments);
});

// POST /posts/:id/comments - Add a comment to a post
app.post('/posts/:id/comments', (req, res) => {
  const postExists = posts.some((p) => p.id === req.params.id);
  if (!postExists) {
    return res.status(404).json({ error: `Post with ID ${req.params.id} not found` });
  }

  if (!req.body.comment) {
    return res.status(400).json({ error: 'Comment text is required' });
  }

  const newComment = {
    id: `c${nextCommentId++}`,
    postId: req.params.id,
    author: req.body.author || 'Philopatir',
    comment: req.body.comment,
    createdAt: new Date().toISOString(),
  };

  comments.push(newComment);
  res.status(201).json(newComment);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
