const db = require("../database/database");

// =============================
// Attendance Page
// =============================
exports.attendancePage=(req,res)=>{

const class_id=req.query.class_id;

db.all(

"SELECT * FROM classes",

[],

(err,classes)=>{

if(err){

console.log(err);

return res.send("Database Error");

}

if(!class_id){

return res.render("attendance",{

classes,

students:[],

selectedClass:""

});

}

db.all(

"SELECT * FROM users WHERE role='Student' AND class_id=?",

[class_id],

(err,students)=>{

if(err){

console.log(err);

return res.send("Database Error");

}

res.render("attendance",{

classes,

students,

selectedClass:class_id

});

});

});

};

// =============================
// Load Students
// =============================

exports.loadStudents = (req, res) => {

    const class_id = req.body.class_id;

    db.all(

        "SELECT * FROM classes",

        [],

        (err, classes) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            db.all(

                "SELECT * FROM users WHERE role='Student' AND class_id=?",

                [class_id],

                (err, students) => {

                    if (err) {

                        console.log(err);

                        return res.send("Database Error");

                    }

                    res.render("attendance", {

                        classes,

                        students,

                        selectedClass: class_id

                    });

                }

            );

        }

    );

};

// =============================
// Save Attendance
// =============================

exports.saveAttendance = (req, res) => {

    const class_id = req.body.class_id;

    const attendance = req.body.attendance;

    if (!attendance) {

        return res.redirect("/attendance");

    }

    const date = new Date().toISOString().split("T")[0];

    const studentIds = Object.keys(attendance);

    let completed = 0;

    studentIds.forEach((student_id) => {

        db.run(

            `INSERT INTO attendance

            (student_id,class_id,attendance_date,status)

            VALUES(?,?,?,?)`,

            [

                student_id,

                class_id,

                date,

                attendance[student_id]

            ],

            function(err){

                if(err){

                    console.log(err);

                }

                completed++;

                if(completed===studentIds.length){

                    res.redirect("/attendance");

                }

            }

        );

    });

};
