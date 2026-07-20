const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "attendance.db");

const db = new sqlite3.Database(dbPath, (err) => {

    if (err) {

        console.log(err.message);

    } else {

        console.log("Connected to SQLite Database");

        db.serialize(() => {

            // ==========================
            // USERS TABLE
            // ==========================

            db.run(`

            CREATE TABLE IF NOT EXISTS users(

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                fullname TEXT NOT NULL,

                email TEXT UNIQUE NOT NULL,

                password TEXT NOT NULL,

                role TEXT NOT NULL,

                class_id INTEGER

            )

            `);

            // ==========================
            // CLASSES TABLE
            // ==========================

            db.run(`

            CREATE TABLE IF NOT EXISTS classes(

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                classname TEXT NOT NULL,

                teacher_id INTEGER

            )

            `);

            // ==========================
            // ATTENDANCE TABLE
            // ==========================

            db.run(`

            CREATE TABLE IF NOT EXISTS attendance(

                id INTEGER PRIMARY KEY AUTOINCREMENT,

                student_id INTEGER,

                class_id INTEGER,

                attendance_date TEXT,

                status TEXT

            )

            `);

            console.log("Tables Created Successfully");

        });

    }

});

module.exports = db;