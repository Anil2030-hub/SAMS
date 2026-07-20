const express=require("express");

const router=express.Router();

const auth=require("../middleware/authMiddleware");

const studentController=require("../controllers/studentController");

router.get(

"/student",

auth.checkLogin,

studentController.dashboard

);

module.exports=router;