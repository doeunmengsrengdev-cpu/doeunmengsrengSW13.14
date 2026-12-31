const student = require('../Models/studentModel');

const getAllStudents = (req, res) => {
    return res.status(200).json({
        status: '200',
        message: 'All students retrieved successfully',
        data: student
    });
}

const addStudent = (req, res) => {
    const { name, age, major, payment, gender } = req.body;
    const newStudent = {
        id: student.length + 1,
        name: name.trim(),
        age: age,
        gender: gender,
        major: major,
        payment: payment
    };
    student.push(newStudent);
    return res.status(201).json({
        status: '201',
        message: 'Student added successfully',
        data: newStudent
    });
}

const createStudent = (req, res) => {
};
const getStudentById = (req, res) => {
    const id = Number(req.params.id);``
    //A. Set status code : 400 => Bad Request
    if(!Number.isInteger(id) || id < 0) {
        return res.status(400).json({
            status: '400',
            message: ' StudentID must be integer not string'
        });
    }
    const findstudent = student.find((s) => s.id === id);
    //B. Set status code : 404 => Not Found
    if(!findstudent) {
        return res.status(404).json({
            status: '404',
            message: 'Student ID not found, check agian' 
        });
    }
    //C. Set status code : 200 => Get Id Success
    return res.status(200).json({
        status: '200',
        message: 'Student found successfully',
        data: findstudent
    });
}

module.exports = {
    getAllStudents,
    addStudent,
    getStudentById
}