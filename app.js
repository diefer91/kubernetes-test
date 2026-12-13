const express = require('express');
const app = express();
app.use(express.json());

const VERSION = process.env.APP_VERSION || 'dev';

let nextId = 3;
let tasks = [
  { id: 1, title: 'Aprender Docker', done: false },
  { id: 2, title: 'Aprender Kubernetes y Helm', done: false },
];

app.get('/', (req, res) => res.json({ message: 'Tasks API 4', version: VERSION }));

app.get('/health', (req, res) => res.json({ status: 'ok', version: VERSION }));

app.get('/tasks', (req, res) => res.json({ count: tasks.length, tasks }));

app.post('/tasks', (req, res) => {
  const { title } = req.body || {};
  if (!title) return res.status(400).json({ error: 'title is required' });
  const task = { id: nextId++, title, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

module.exports = app;