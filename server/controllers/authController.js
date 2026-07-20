const db = require("../database/database");

const bcrypt = require("bcrypt");

// =============================
// Show Login Page
// =============================

exports.showLogin = (req, res) => {

    res.render("login");

};

// =============================
// Login User
// =============================

exports.loginUser = (req, res) => {

    const email = req.body.email;

    const password = req.body.password;

    db.get(

        "SELECT * FROM users WHERE email = ?",

        [email],

        async (err, user) => {

            if (err) {

                console.log(err);

                return res.send("Database Error");

            }

            if (!user) {

                return res.send("User Not Found");

            }

            const match = await bcrypt.compare(

                password,

                user.password

            );

            if (!match) {

                return res.send("Incorrect Password");

            }

            // Create Session

            req.session.user = {

                id: user.id,

                fullname: user.fullname,

                role: user.role

            };

            // Redirect according to role

            if (user.role === "Admin") {

                return res.redirect("/admin");

            }

            if (user.role === "Teacher") {

                return res.redirect("/teacher");

            }

            if (user.role === "Student") {

                return res.redirect("/student");

            }

            res.send("Invalid Role");

        }

    );

};

// =============================
// Logout
// =============================

exports.logoutUser = (req, res) => {

    req.session.destroy(() => {

        res.redirect("/login");

    });

};