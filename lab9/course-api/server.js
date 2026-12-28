require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const courseRouter = require('./routes/courseRouter');
const Course = require('./models/Course');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Built-in & third-party middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Application-level logger middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Mount Courses router
app.use('/api/courses', courseRouter);

// Health endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

// 404 catch-all middleware
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const SAMPLE_COURSES = [
  {
    title: 'Full-Stack Web Development Bootcamp',
    description: 'Master HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB by building real projects.',
    instructor: 'Mina Shawket',
    price: 49.99,
    category: 'Web Development',
    enrolledStudents: 1420,
  },
  {
    title: 'UI/UX Design Systems with Figma',
    description: 'Learn component libraries, auto-layout, color contrast, and responsive prototyping workflows.',
    instructor: 'Sara Hassan',
    price: 39.99,
    category: 'Design',
    enrolledStudents: 865,
  },
  {
    title: 'Digital Marketing & SEO Strategy',
    description: 'Grow organic traffic, optimize conversion funnels, and measure campaign ROI with analytics.',
    instructor: 'Omar Adel',
    price: 29.99,
    category: 'Marketing',
    enrolledStudents: 640,
  },
];

let memoryServer = null;

async function connectDatabase() {
  let uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/course_management';

  if (process.env.USE_MEMORY_DB === 'true') {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create({
      binary: { version: process.env.MONGOMS_VERSION || '7.0.14' },
    });
    uri = memoryServer.getUri();
    console.log('Started in-memory MongoDB server');
  }

  await mongoose.connect(uri);
  console.log('Successful Connection to MongoDB');

  if (process.env.SEED_SAMPLE_DATA === 'true') {
    const existingCount = await Course.countDocuments();
    if (existingCount === 0) {
      await Course.insertMany(SAMPLE_COURSES);
      console.log(`Seeded ${SAMPLE_COURSES.length} sample courses`);
    }
  }
}

async function startServer() {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
      console.log('Press Ctrl+C to stop the server');
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

async function shutdown() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
  }
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

if (require.main === module) {
  startServer();
}

module.exports = { app, connectDatabase, SAMPLE_COURSES };
