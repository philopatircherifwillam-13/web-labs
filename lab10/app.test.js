const request = require('supertest');
const app = require('./app');

describe('Course Management API (Lab 10 CI)', () => {
  test('GET /api/health returns 200 and status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(500);
    expect(res.body.status).toBe('ok');
    expect(res.body.service).toBe('course-api');
  });

  test('GET /api/courses/:id returns 400 for invalid ObjectId', async () => {
    const res = await request(app).get('/api/courses/not-a-valid-id');
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Invalid course ID format');
  });

  test('GET /non-existent-route returns 404', async () => {
    const res = await request(app).get('/non-existent-route');
    expect(res.statusCode).toBe(404);
    expect(res.body.message).toBe('Route not found');
  });
});
