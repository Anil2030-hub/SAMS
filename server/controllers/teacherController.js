const db = require("../database/database");

exports.dashboard = (req, res) => {

    db.all(

        `SELECT *
         FROM classes
         WHERE teacher_id = ?`,

        [req.session.user.id],

        (err, rows) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            res.render("teacherDashboard", {

                user: req.session.user,

                classes: rows

            });

        }

    );

};
