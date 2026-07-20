const db = require("../database/database");
const { Parser } = require("json2csv");
const PDFDocument = require("pdfkit");

// ===============================
// Reports Page
// ===============================

exports.reportsPage = (req, res) => {

    db.all(

        "SELECT * FROM classes",

        [],

        (err, classes) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            res.render("reports", {

                classes,

                report: [],

                selectedClass: ""

            });

        }

    );

};

// ===============================
// Generate Report
// ===============================

exports.generateReport = (req, res) => {

    const class_id = req.body.class_id;

    db.all(

        `SELECT

        users.fullname,

        attendance.attendance_date,

        attendance.status

        FROM attendance

        INNER JOIN users

        ON attendance.student_id = users.id

        WHERE attendance.class_id = ?

        ORDER BY attendance.attendance_date DESC`,

        [class_id],

        (err, report) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            db.all(

                "SELECT * FROM classes",

                [],

                (err, classes) => {

                    if (err) {

                        console.log(err);

                        return res.send("Database Error");

                    }

                    res.render("reports", {

                        classes,

                        report,

                        selectedClass: class_id

                    });

                }

            );

        }

    );

};

exports.exportCSV = (req, res) => {

    const class_id = req.params.class_id;

    db.all(

        `SELECT
        users.fullname AS Student,
        attendance.attendance_date AS Date,
        attendance.status AS Status

        FROM attendance

        INNER JOIN users
        ON attendance.student_id = users.id

        WHERE attendance.class_id = ?`,

        [class_id],

        (err, rows) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            const parser = new Parser();

            const csv = parser.parse(rows);

            res.header("Content-Type", "text/csv");

            res.attachment("AttendanceReport.csv");

            return res.send(csv);

        }

    );

};

exports.exportPDF = (req, res) => {

    const class_id = req.params.class_id;

    db.all(

        `SELECT
        users.fullname,
        attendance.attendance_date,
        attendance.status

        FROM attendance

        INNER JOIN users
        ON attendance.student_id = users.id

        WHERE attendance.class_id=?`,

        [class_id],

        (err, rows) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            const doc = new PDFDocument();

            res.setHeader(
                "Content-Type",
                "application/pdf"
            );

            res.setHeader(
                "Content-Disposition",
                "attachment; filename=AttendanceReport.pdf"
            );

            doc.pipe(res);

            doc.fontSize(20);

            doc.text("Attendance Report");

            doc.moveDown();

            rows.forEach((row) => {

                doc.text(
                    `${row.fullname} | ${row.attendance_date} | ${row.status}`
                );

            });

            doc.end();

        }

    );

};
