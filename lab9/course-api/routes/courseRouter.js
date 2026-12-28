const express = require('express');
const mongoose = require('mongoose');
const Course = require('../models/Course');

const router = express.Router();

// Router-level middleware: logs requests entering the courses router
router.use((req, res, next) => {
  console.log(`[courseRouter] ${req.method} ${req.originalUrl}`);
  next();
});

// Helper to validate MongoDB ObjectId
function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// GET /api/courses (optional ?category= filter)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }
    const courses = await Course.find(filter).sort({ createdAt: -1 });
    res.status(200).json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch courses', error: err.message });
  }
});

// GET /api/courses/:id
router.get('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid course ID format' });
  }
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.status(200).json(course);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch course', error: err.message });
  }
});

// POST /api/courses
router.post('/', async (req, res) => {
  try {
    const newCourse = await Course.create({
      title: req.body.title,
      description: req.body.description,
      instructor: req.body.instructor,
      price: req.body.price,
      category: req.body.category,
      enrolledStudents: req.body.enrolledStudents ?? 0,
    });
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create course', error: err.message });
  }
});

// PUT /api/courses/:id
router.put('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid course ID format' });
  }
  try {
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updatedCourse) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.status(200).json(updatedCourse);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update course', error: err.message });
  }
});

// PATCH /api/courses/:id/enroll - increment enrolledStudents by 1
router.patch('/:id/enroll', async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid course ID format' });
  }
  try {
    const enrolledCourse = await Course.findByIdAndUpdate(
      req.params.id,
      { $inc: { enrolledStudents: 1 } },
      { new: true }
    );
    if (!enrolledCourse) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.status(200).json(enrolledCourse);
  } catch (err) {
    res.status(500).json({ message: 'Failed to enroll student', error: err.message });
  }
});

// DELETE /api/courses/:id
router.delete('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid course ID format' });
  }
  try {
    const deletedCourse = await Course.findByIdAndDelete(req.params.id);
    if (!deletedCourse) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.status(200).json({ message: 'Course deleted successfully', course: deletedCourse });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete course', error: err.message });
  }
});

module.exports = router;
