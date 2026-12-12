const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('./app');

test('GET / returns API info', async () => {
  const res = await request(app).get('/');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.message, 'Tasks API 2');
  assert.ok(res.body.version);
});

test('GET /health returns ok status', async () => {
  const res = await request(app).get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'ok');
});

test('GET /tasks returns the task list', async () => {
  const res = await request(app).get('/tasks');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.count, 2);
  assert.strictEqual(res.body.tasks.length, 2);
});

test('POST /tasks creates a task', async () => {
  const res = await request(app)
    .post('/tasks')
    .send({ title: 'Escribir tests con supertest' });
  assert.strictEqual(res.status, 201);
  assert.strictEqual(res.body.title, 'Escribir tests con supertest');
  assert.strictEqual(res.body.done, false);
  assert.ok(res.body.id);
});

test('POST /tasks without title returns 400', async () => {
  const res = await request(app).post('/tasks').send({});
  assert.strictEqual(res.status, 400);
  assert.strictEqual(res.body.error, 'title is required');
});
