
const express = require('express');
const router = express.Router();

// Temporary sample data
const students = [
  { id: 1, name: 'Alice', age: 20 },
  { id: 2, name: 'Bob', age: 22 },
];

// GET /api/students
router.get('/', (req, res) => {
  res.json(students);
});

module.exports = router;
