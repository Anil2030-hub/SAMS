const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const teacherController = require("../controllers/teacherController");

// ==============================
// Teacher Dashboard
// ==============================

router.get("/teacher", auth.checkLogin, teacherController.dashboard);

module.exports = router;
