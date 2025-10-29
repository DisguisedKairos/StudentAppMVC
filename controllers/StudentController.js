const Student = require('../models/Student');

const StudentController = {
  // List all students - render index view
  list: function(req, res) {
    Student.getAll((err, students) => {
      if (err) return res.status(500).json({ error: err.message || err });
      res.render('index', { students: students });
    });
  },

  // Get a single student by ID - render student view
  getById: function(req, res) {
    const id = req.params.id;
    Student.getById(id, (err, student) => {
      if (err) return res.status(500).json({ error: err.message || err });
      if (!student) return res.status(404).json({ message: 'Student not found' });
      res.render('student', { student: student });
    });
  },

  // Render edit form
  editForm: function(req, res) {
    const id = req.params.id;
    Student.getById(id, (err, student) => {
      if (err) return res.status(500).json({ error: err.message || err });
      if (!student) return res.status(404).json({ message: 'Student not found' });
      res.render('editStudent', { student: student });
    });
  },

  // Add a new student
  add: function(req, res) {
    const student = {
      name: req.body.name,
      dob: req.body.dob,
      contact: req.body.contact,
      image: req.file ? req.file.filename : 'default.png'
    };
    
    Student.add(student, (err, result) => {
      if (err) return res.status(500).json({ error: err.message || err });
      res.redirect('/');
    });
  },

  // Update an existing student
  update: function(req, res) {
    const id = req.params.id;
    const student = {
      name: req.body.name,
      dob: req.body.dob,
      contact: req.body.contact,
      image: req.file ? req.file.filename : req.body.existingImage
    };
    
    Student.update(id, student, (err, result) => {
      if (err) return res.status(500).json({ error: err.message || err });
      if (result.affectedRows === 0) return res.status(404).json({ message: 'Student not found' });
      res.redirect('/');
    });
  },

  // Delete a student
  delete: function(req, res) {
    const id = req.params.id;
    Student.delete(id, (err, result) => {
      if (err) return res.status(500).json({ error: err.message || err });
      if (result.affectedRows === 0) return res.status(404).json({ message: 'Student not found' });
      res.redirect('/');
    });
  }
};

module.exports = StudentController;