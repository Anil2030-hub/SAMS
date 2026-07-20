const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

// =====================
// Admin Dashboard
// =====================

router.get("/admin", auth.checkLogin, (req, res) => {

    res.render("adminDashboard", {

        user: req.session.user

    });

});




module.exports = router;