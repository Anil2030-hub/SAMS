const db = require("../database/database");

exports.dashboard = (req, res) => {

    const studentId = req.session.user.id;

    db.all(

        `SELECT
        attendance.attendance_date,
        attendance.status,
        classes.classname

        FROM attendance

        INNER JOIN classes
        ON attendance.class_id = classes.id

        WHERE attendance.student_id = ?

        ORDER BY attendance.attendance_date DESC`,

        [studentId],

        (err, rows) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            let total = rows.length;

            let present = rows.filter(r => r.status === "Present").length;

            let percentage = 0;

            if(total>0){

                percentage=((present/total)*100).toFixed(2);

            }

            res.render("studentDashboard",{

                user:req.session.user,

                attendance:rows,

                percentage

            });

        }

    );

};