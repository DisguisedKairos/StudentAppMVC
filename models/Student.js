// ...existing code...
const db = require('../db');

/**
 * Function-based Student model using MVC pattern.
 * Each method accepts parameters and a callback(err, result).
 */
const StudentModel = {
  getAll: function(callback) {
    const sql = 'SELECT studentId, name, dob, contact, image FROM students';
    db.query(sql, (err, results) => {
      if (err) return callback(err);
      return callback(null, results);
    });
  },

  getById: function(studentId, callback) {
    const sql = 'SELECT studentId, name, dob, contact, image FROM students WHERE studentId = ?';
    db.query(sql, [studentId], (err, results) => {
      if (err) return callback(err);
      return callback(null, results[0] || null);
    });
  },

  add: function(student, callback) {
    const sql = 'INSERT INTO students (name, dob, contact, image) VALUES (?, ?, ?, ?)';
    const params = [student.name, student.dob, student.contact, student.image];
    db.query(sql, params, (err, result) => {
      if (err) return callback(err);
      // return newly inserted id and affectedRows
      return callback(null, { insertId: result.insertId, affectedRows: result.affectedRows });
    });
  },

  update: function(studentId, student, callback) {
    const sql = 'UPDATE students SET name = ?, dob = ?, contact = ?, image = ? WHERE studentId = ?';
    const params = [student.name, student.dob, student.contact, student.image, studentId];
    db.query(sql, params, (err, result) => {
      if (err) return callback(err);
      return callback(null, { affectedRows: result.affectedRows, changedRows: result.changedRows });
    });
  },

  delete: function(studentId, callback) {
    const sql = 'DELETE FROM students WHERE studentId = ?';
    db.query(sql, [studentId], (err, result) => {
      if (err) return callback(err);
      return callback(null, { affectedRows: result.affectedRows });
    });
  }
};

module.exports = StudentModel;
// ...existing code...