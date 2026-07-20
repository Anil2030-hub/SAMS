const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const auth = require("../middleware/authMiddleware");

// ===========================
// Teacher Management
// ===========================

// View Teachers
router.get("/teachers", auth.checkLogin, adminController.viewTeachers);

// Add Teacher Page
router.get("/teacher/add", auth.checkLogin, adminController.addTeacherPage);

// Save Teacher
router.post("/teacher/add", auth.checkLogin, adminController.saveTeacher);

// Delete Teacher
router.get("/teacher/delete/:id", auth.checkLogin, adminController.deleteTeacher);

// ===========================
// Student Management
// ===========================

// View Students
router.get("/students", auth.checkLogin, adminController.viewStudents);

// Add Student Page
router.get("/student/add", auth.checkLogin, adminController.addStudentPage);

// Save Student
router.post("/student/add", auth.checkLogin, adminController.saveStudent);

// Delete Student
router.get("/student/delete/:id", auth.checkLogin, adminController.deleteStudent);



// ===========================
// Class Management
// ===========================

// View Classes

router.get("/classes",
auth.checkLogin,
adminController.viewClasses);

// Add Class Page

router.get("/class/add",
auth.checkLogin,
adminController.addClassPage);

// Save Class

router.post("/class/add",
auth.checkLogin,
adminController.saveClass);

// Delete Class

router.get("/class/delete/:id",
auth.checkLogin,
adminController.deleteClass);

module.exports = router;

