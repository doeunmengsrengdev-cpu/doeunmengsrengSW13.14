const express = require('express');
const router = express.Router();
const { getAllStudents, addStudent, getStudentById } = require('../Controllers/studentController');

//using get method + status 200
router.get('/', getAllStudents);
//using post method + status 201
router.post('/', addStudent);
//using get method => studentbyid + status 200, 400, 404
router.get('/:id', getStudentById);
module.exports = router;