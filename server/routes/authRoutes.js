const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");

// Show Login Page
router.get("/login", authController.showLogin);

// Process Login
router.post("/login", authController.loginUser);

// Logout
router.get("/logout", authController.logoutUser);

module.exports = router;