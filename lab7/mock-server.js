const http = require('http');

const PORT = Number(process.env.PORT) || 4000;

let nextPostId = 4;
let nextCommentId = 5;

let posts = [
  {
    id: '1',
    name: 'Understanding REST APIs',
    content: 'REST maps CRUD operations directly to HTTP methods: POST (Create), GET (Read), PUT (Update), and DELETE (Delete).',
    createdAt: '2026-12-20T10:15:00.000Z',
  },
  {
    id: '2',
    name: 'Async / Await in JavaScript',
    content: 'Using async/await with fetch() keeps our React frontend responsive while waiting for network requests to resolve.',
    createdAt: '2026-12-22T14:30:00.000Z',
  },
  {
    id: '3',
    name: 'Testing Endpoints with Postman',
    content: 'Before wiring the frontend, designing and verifying our mock API contract in Postman saves tons of debugging time.',
    createdAt: '2026-12-24T09:00:00.000Z',
  },
];

let comments = [
  {
    id: 'c1',
    postId: '1',
    author: 'Sara',
    comment: 'Path parameters for IDs and query parameters for filtering finally clicked!',
    createdAt: '2026-12-20T11:00:00.000Z',
  },
  {
    id: 'c2',
    postId: '1',
    author: 'Omar',
    comment: 'Remember: GET requests should never carry a request body.',
    createdAt: '2026-12-20T12:20:00.000Z',
  },
  {
    id: 'c3',
    postId: '2',
    author: 'Ali',
    comment: 'Wrapping await fetch() inside try/catch makes error handling so clean.',
    createdAt: '2026-12-22T15:05:00.000Z',
  },
  {
    id: 'c4',
    postId: '3',
    author: 'Mina',
    comment: 'Importing the Postman collection makes team collaboration easy.',
    createdAt: '2026-12-24T09:45:00.000Z',
  },
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname.replace(/\/+$/, '') || '/';

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    return res.end();
  }

  // GET /posts
  if (req.method === 'GET' && pathname === '/posts') {
    return sendJson(res, 200, posts);
  }

  // POST /posts
  if (req.method === 'POST' && pathname === '/posts') {
    try {
      const body = await readJsonBody(req);
      if (!body.name || !body.content) {
        return sendJson(res, 400, { error: 'Both name and content are required' });
      }
      const newPost = {
        id: String(nextPostId++),
        name: body.name,
        content: body.content,
        createdAt: new Date().toISOString(),
      };
      posts = [newPost, ...posts];
      return sendJson(res, 201, newPost);
    } catch {
      return sendJson(res, 400, { error: 'Invalid JSON body' });
    }
  }

  // /posts/:id/comments
  const commentsMatch = pathname.match(/^\/posts\/([^/]+)\/comments$/);
  if (commentsMatch) {
    const postId = commentsMatch[1];
    const postExists = posts.some((p) => p.id === postId);
    if (!postExists) {
      return sendJson(res, 404, { error: `Post ${postId} not found` });
    }

    if (req.method === 'GET') {
      return sendJson(
        res,
        200,
        comments.filter((c) => c.postId === postId)
      );
    }

    if (req.method === 'POST') {
      try {
        const body = await readJsonBody(req);
        if (!body.comment) {
          return sendJson(res, 400, { error: 'Comment text is required' });
        }
        const newComment = {
          id: `c${nextCommentId++}`,
          postId,
          author: body.author || 'Philopatir',
          comment: body.comment,
          createdAt: new Date().toISOString(),
        };
        comments.push(newComment);
        return sendJson(res, 201, newComment);
      } catch {
        return sendJson(res, 400, { error: 'Invalid JSON body' });
      }
    }
  }

  // /posts/:id
  const postMatch = pathname.match(/^\/posts\/([^/]+)$/);
  if (postMatch) {
    const postId = postMatch[1];
    const index = posts.findIndex((p) => p.id === postId);
    if (index === -1) {
      return sendJson(res, 404, { error: `Post ${postId} not found` });
    }

    if (req.method === 'GET') {
      return sendJson(res, 200, posts[index]);
    }

    if (req.method === 'PUT') {
      try {
        const body = await readJsonBody(req);
        posts[index] = {
          ...posts[index],
          name: body.name ?? posts[index].name,
          content: body.content ?? posts[index].content,
        };
        return sendJson(res, 200, posts[index]);
      } catch {
        return sendJson(res, 400, { error: 'Invalid JSON body' });
      }
    }

    if (req.method === 'DELETE') {
      const [deleted] = posts.splice(index, 1);
      comments = comments.filter((c) => c.postId !== postId);
      return sendJson(res, 200, { message: 'Post deleted successfully', post: deleted });
    }
  }

  return sendJson(res, 404, { error: 'Endpoint not found' });
});

server.listen(PORT, () => {
  console.log(`Mini-Twitter Mock Server running at http://localhost:${PORT}`);
});
