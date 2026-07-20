const express=require("express");

const router=express.Router();

const auth=require("../middleware/authMiddleware");

const attendanceController=require("../controllers/attendanceController");

router.get(

"/attendance",

auth.checkLogin,

attendanceController.attendancePage

);

router.post(

"/attendance",

auth.checkLogin,

attendanceController.loadStudents

);

router.post(

"/attendance/save",

auth.checkLogin,

attendanceController.saveAttendance

);

module.exports=router;