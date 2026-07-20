const db = require("../database/database");
const bcrypt = require("bcrypt");

// =============================
// View Teachers
// =============================

exports.viewTeachers = (req, res) => {

    db.all(

        "SELECT * FROM users WHERE role = ?",

        ["Teacher"],

        (err, rows) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            res.render("teachers", {

                teachers: rows

            });

        }

    );

};

// =============================
// Add Teacher Page
// =============================

exports.addTeacherPage = (req, res) => {

    res.render("addTeacher");

};

// =============================
// Save Teacher
// =============================

exports.saveTeacher = async (req, res) => {

    const fullname = req.body.fullname;

    const email = req.body.email;

    const password = req.body.password;

    const role = "Teacher";

    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(

        `INSERT INTO users(fullname,email,password,role)

        VALUES(?,?,?,?)`,

        [

            fullname,

            email,

            hashedPassword,

            role

        ],

        function(err){

            if(err){

                console.log(err);

                return res.send("Insert Failed");

            }

            res.redirect("/teachers");

        }

    );

};

// =============================
// Delete Teacher
// =============================

exports.deleteTeacher = (req, res) => {

    const id = req.params.id;

    db.run(

        "DELETE FROM users WHERE id=?",

        [id],

        function(err){

            if(err){

                console.log(err);

                return res.send("Delete Failed");

            }

            res.redirect("/teachers");

        }

    );

};

// =============================
// View Students
// =============================

exports.viewStudents = (req, res) => {

    db.all(

        `
SELECT
users.id,
users.fullname,
users.email,
classes.classname
FROM users
LEFT JOIN classes
ON users.class_id=classes.id
WHERE role='Student'
`,

        [],

        (err, rows) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            res.render("students", {

                students: rows

            });

        }

    );

};

// =============================
// Add Student Page
// =============================

exports.addStudentPage = (req, res) => {

    db.all(

        "SELECT * FROM classes",

        [],

        (err, classes) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            res.render("addStudent", {

                classes

            });

        }

    );

};

// =============================
// Save Student
// =============================

exports.saveStudent = async (req, res) => {

    const fullname = req.body.fullname;

    const email = req.body.email;

    const password = req.body.password;

    const class_id = req.body.class_id;

    const role = "Student";

    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(

        `INSERT INTO users
(fullname,email,password,role,class_id)
VALUES(?,?,?,?,?)`,

        [

            fullname,

            email,

            hashedPassword,

            role,

            class_id

        ],

        function(err){

            if(err){

                console.log(err);

                return res.send("Insert Failed");

            }

            res.redirect("/students");

        }

    );

};

// =============================
// Delete Student
// =============================

exports.deleteStudent = (req, res) => {

    const id = req.params.id;

    db.run(

        "DELETE FROM users WHERE id=?",

        [id],

        function(err){

            if(err){

                console.log(err);

                return res.send("Delete Failed");

            }

            res.redirect("/students");

        }

    );

};

// =============================
// View Classes
// =============================

exports.viewClasses = (req, res) => {

    db.all(

        `SELECT
        classes.id,
        classes.classname,
        users.fullname AS teacher_name
        FROM classes
        LEFT JOIN users
        ON classes.teacher_id = users.id`,

        [],

        (err, rows) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            res.render("classes", {

                classes: rows

            });

        }

    );

};

// =============================
// Add Class Page
// =============================

exports.addClassPage = (req, res) => {

    db.all(

        "SELECT * FROM users WHERE role = ?",

        ["Teacher"],

        (err, teachers) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            res.render("addClass", {

                teachers

            });

        }

    );

};

// =============================
// Save Class
// =============================

exports.saveClass = (req, res) => {

    const classname = req.body.classname;

    const teacher_id = req.body.teacher_id;

    db.run(

        `INSERT INTO classes(classname, teacher_id)
         VALUES(?, ?)`,

        [classname, teacher_id],

        function(err){

            if(err){

                console.log(err);

                return res.send("Insert Failed");

            }

            res.redirect("/classes");

        }

    );

};

// =============================
// Delete Class
// =============================

exports.deleteClass = (req, res) => {

    const id = req.params.id;

    db.run(

        "DELETE FROM classes WHERE id = ?",

        [id],

        function(err){

            if(err){

                console.log(err);

                return res.send("Delete Failed");

            }

            res.redirect("/classes");

        }

    );

};