const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static('public'));

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/studentDB')
  .then(() => console.log('MongoDB Connected!'))
  .catch(err => console.log('Error:', err));

// Schema
const studentSchema = new mongoose.Schema({
  name: String,
  rollNumber: String,
  semester: Number,
  marks: Number,
  createdAt: { type: Date, default: Date.now }
});

const Student = mongoose.model('Student', studentSchema);

// GET all students
app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// GET one student
app.get('/students/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.json(student);
});

// POST - add student
app.post('/students', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ message: 'Student added!', student });
  } catch (err) {
    res.json({ message: err.message });
  }
});

// PUT - update student
app.put('/students/:id', async (req, res) => {
  const updated = await Student.findByIdAndUpdate(
    req.params.id, req.body, { new: true }
  );
  res.json({ message: 'Student updated!', student: updated });
});

// DELETE - remove student
app.delete('/students/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Student deleted!' });
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});