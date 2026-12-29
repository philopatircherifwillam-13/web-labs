const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const courseRouter = require('./routes/courseRouter');

const app = express();

// Built-in & third-party middleware
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Application-level request logger middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Health endpoint used by CI tests & Railway checks
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'course-api',
    uptime: process.uptime(),
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

// Mount Courses router
app.use('/api/courses', courseRouter);

// Catch-all 404 middleware
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;
