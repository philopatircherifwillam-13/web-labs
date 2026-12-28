const assert = require('assert');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

async function runTests() {
  console.log(`Testing Lab 8 Express API at ${BASE_URL}...`);

  // 1. GET /posts
  let res = await fetch(`${BASE_URL}/posts`);
  assert.strictEqual(res.status, 200, 'GET /posts should return 200');
  const initialPosts = await res.json();
  assert(Array.isArray(initialPosts) && initialPosts.length >= 2, 'Initial posts should be populated');
  console.log(`PASS: GET /posts returned ${initialPosts.length} posts`);

  // 2. POST /posts
  res = await fetch(`${BASE_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Test Post', content: 'Created by automated test.' }),
  });
  assert.strictEqual(res.status, 201, 'POST /posts should return 201');
  const createdPost = await res.json();
  assert(createdPost.id, 'Created post should have an ID');
  console.log(`PASS: POST /posts created post ID=${createdPost.id}`);

  // 3. GET /posts/:id
  res = await fetch(`${BASE_URL}/posts/${createdPost.id}`);
  assert.strictEqual(res.status, 200, 'GET /posts/:id should return 200');
  const fetchedPost = await res.json();
  assert.strictEqual(fetchedPost.name, 'Test Post');
  console.log(`PASS: GET /posts/${createdPost.id} returned created post`);

  // 4. PUT /posts/:id
  res = await fetch(`${BASE_URL}/posts/${createdPost.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Updated Test Post', content: 'Edited content.' }),
  });
  assert.strictEqual(res.status, 200, 'PUT /posts/:id should return 200');
  const updatedPost = await res.json();
  assert.strictEqual(updatedPost.name, 'Updated Test Post');
  console.log(`PASS: PUT /posts/${createdPost.id} updated post`);

  // 5. POST /posts/:id/comments
  res = await fetch(`${BASE_URL}/posts/${createdPost.id}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ author: 'Tester', comment: 'First comment!' }),
  });
  assert.strictEqual(res.status, 201, 'POST /posts/:id/comments should return 201');
  console.log(`PASS: POST /posts/${createdPost.id}/comments added comment`);

  // 6. GET /posts/:id/comments
  res = await fetch(`${BASE_URL}/posts/${createdPost.id}/comments`);
  assert.strictEqual(res.status, 200, 'GET /posts/:id/comments should return 200');
  const postComments = await res.json();
  assert.strictEqual(postComments.length, 1);
  assert.strictEqual(postComments[0].comment, 'First comment!');
  console.log(`PASS: GET /posts/${createdPost.id}/comments returned 1 comment`);

  // 7. DELETE /posts/:id
  res = await fetch(`${BASE_URL}/posts/${createdPost.id}`, { method: 'DELETE' });
  assert.strictEqual(res.status, 200, 'DELETE /posts/:id should return 200');
  console.log(`PASS: DELETE /posts/${createdPost.id} deleted post`);

  // 8. Verify 404 after delete
  res = await fetch(`${BASE_URL}/posts/${createdPost.id}`);
  assert.strictEqual(res.status, 404, 'GET deleted post should return 404');
  console.log('PASS: GET deleted post returned 404');

  console.log('ALL LAB 8 API TESTS PASSED!');
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
