const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const reportController = require("../controllers/reportController");

// ======================
// Report Page
// ======================

router.get(

"/reports",

auth.checkLogin,

reportController.reportsPage

);

// ======================
// Generate Report
// ======================

router.post(

"/reports",

auth.checkLogin,

reportController.generateReport

);

// Export CSV
router.get(
    "/reports/csv/:class_id",
    auth.checkLogin,
    reportController.exportCSV
);

// Export PDF
router.get(
    "/reports/pdf/:class_id",
    auth.checkLogin,
    reportController.exportPDF
);

module.exports = router;
