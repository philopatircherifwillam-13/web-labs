const assert = require('assert');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { app } = require('./server');

async function runTests() {
  const mongod = await MongoMemoryServer.create({
    binary: { version: process.env.MONGOMS_VERSION || '7.0.14' },
  });
  const uri = mongod.getUri();
  await mongoose.connect(uri);

  const server = app.listen(0);
  const { port } = server.address();
  const BASE_URL = `http://127.0.0.1:${port}`;
  console.log(`Testing Lab 9 Course API at ${BASE_URL} with real Mongoose + MongoMemoryServer...`);

  try {
    // 1. POST /api/courses
    let res = await fetch(`${BASE_URL}/api/courses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Express & MongoDB Deep Dive',
        description: 'Build production REST APIs with Express routers and Mongoose.',
        instructor: 'Philopatir Sherif',
        price: 44.99,
        category: 'Web Development',
      }),
    });
    assert.strictEqual(res.status, 201, 'POST should return 201');
    const created = await res.json();
    assert(created._id, 'Created document must have MongoDB _id');
    assert.strictEqual(created.enrolledStudents, 0, 'enrolledStudents should default to 0');
    console.log(`PASS: POST /api/courses created _id=${created._id} (default enrolledStudents=0)`);

    // 2. GET /api/courses
    res = await fetch(`${BASE_URL}/api/courses`);
    assert.strictEqual(res.status, 200);
    const list = await res.json();
    assert.strictEqual(list.length, 1);
    console.log('PASS: GET /api/courses returned 1 course');

    // 3. GET /api/courses?category=Web Development
    res = await fetch(`${BASE_URL}/api/courses?category=Web%20Development`);
    assert.strictEqual(res.status, 200);
    const filtered = await res.json();
    assert.strictEqual(filtered.length, 1);
    console.log('PASS: GET /api/courses?category=Web Development matched 1 course');

    // 4. GET /api/courses/:id
    res = await fetch(`${BASE_URL}/api/courses/${created._id}`);
    assert.strictEqual(res.status, 200);
    const single = await res.json();
    assert.strictEqual(single.title, 'Express & MongoDB Deep Dive');
    console.log(`PASS: GET /api/courses/${created._id} returned course`);

    // 5. PUT /api/courses/:id
    res = await fetch(`${BASE_URL}/api/courses/${created._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ price: 29.99 }),
    });
    assert.strictEqual(res.status, 200);
    const updated = await res.json();
    assert.strictEqual(updated.price, 29.99);
    console.log('PASS: PUT /api/courses/:id updated price to 29.99');

    // 6. PATCH /api/courses/:id/enroll
    res = await fetch(`${BASE_URL}/api/courses/${created._id}/enroll`, { method: 'PATCH' });
    assert.strictEqual(res.status, 200);
    const enrolled = await res.json();
    assert.strictEqual(enrolled.enrolledStudents, 1);
    console.log('PASS: PATCH /api/courses/:id/enroll incremented enrolledStudents to 1');

    // 7. DELETE /api/courses/:id
    res = await fetch(`${BASE_URL}/api/courses/${created._id}`, { method: 'DELETE' });
    assert.strictEqual(res.status, 200);
    console.log(`PASS: DELETE /api/courses/${created._id} deleted course`);

    // 8. Verify 404 after delete
    res = await fetch(`${BASE_URL}/api/courses/${created._id}`);
    assert.strictEqual(res.status, 404);
    console.log('PASS: GET deleted course returned 404');

    console.log('ALL LAB 9 COURSE API TESTS PASSED!');
  } finally {
    server.close();
    await mongoose.disconnect();
    await mongod.stop();
  }
}

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
