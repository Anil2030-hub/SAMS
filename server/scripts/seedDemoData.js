const bcrypt = require("bcrypt");
const db = require("../database/database");

const teachers = [
    ["Oliver Bennett", "oliver.bennett@demo.uk"],
    ["Amelia Clarke", "amelia.clarke@demo.uk"],
    ["James Wilson", "james.wilson@demo.uk"]
];

const classes = [
    ["Year 7A", "oliver.bennett@demo.uk"],
    ["Year 8B", "amelia.clarke@demo.uk"],
    ["Year 9C", "james.wilson@demo.uk"]
];

const students = [
    ["Harry Thompson", "harry.thompson@demo.uk", "Year 7A"],
    ["Isla Morgan", "isla.morgan@demo.uk", "Year 7A"],
    ["Noah Edwards", "noah.edwards@demo.uk", "Year 8B"],
    ["Ava Patel", "ava.patel@demo.uk", "Year 8B"],
    ["George Williams", "george.williams@demo.uk", "Year 9C"],
    ["Mia Hughes", "mia.hughes@demo.uk", "Year 9C"]
];

const attendanceDates = [
    "2026-07-08",
    "2026-07-09",
    "2026-07-10"
];

const run = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function(err){
            if (err) {
                reject(err);
            } else {
                resolve(this);
            }
        });
    });
};

const get = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
            if (err) {
                reject(err);
            } else {
                resolve(row);
            }
        });
    });
};

const all = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
};

async function seedDemoData() {
    const teacherPassword = await bcrypt.hash("teacher123", 10);
    const studentPassword = await bcrypt.hash("student123", 10);

    for (const [fullname, email] of teachers) {
        const existing = await get(
            "SELECT id FROM users WHERE email=?",
            [email]
        );

        if (!existing) {
            await run(
                "INSERT INTO users(fullname,email,password,role) VALUES(?,?,?,?)",
                [fullname, email, teacherPassword, "Teacher"]
            );
        }
    }

    for (const [classname, teacherEmail] of classes) {
        const existingClass = await get(
            "SELECT id FROM classes WHERE classname=?",
            [classname]
        );

        if (!existingClass) {
            const teacher = await get(
                "SELECT id FROM users WHERE email=?",
                [teacherEmail]
            );

            await run(
                "INSERT INTO classes(classname,teacher_id) VALUES(?,?)",
                [classname, teacher.id]
            );
        }
    }

    for (const [fullname, email, classname] of students) {
        const existing = await get(
            "SELECT id FROM users WHERE email=?",
            [email]
        );

        if (!existing) {
            const classRow = await get(
                "SELECT id FROM classes WHERE classname=?",
                [classname]
            );

            await run(
                "INSERT INTO users(fullname,email,password,role,class_id) VALUES(?,?,?,?,?)",
                [fullname, email, studentPassword, "Student", classRow.id]
            );
        }
    }

    const demoStudents = await all(
        "SELECT id, class_id FROM users WHERE role='Student' AND email LIKE '%@demo.uk'"
    );

    for (const student of demoStudents) {
        for (let i = 0; i < attendanceDates.length; i++) {
            const existingAttendance = await get(
                "SELECT id FROM attendance WHERE student_id=? AND class_id=? AND attendance_date=?",
                [student.id, student.class_id, attendanceDates[i]]
            );

            if (!existingAttendance) {
                const status = (student.id + i) % 4 === 0 ? "Absent" : "Present";

                await run(
                    "INSERT INTO attendance(student_id,class_id,attendance_date,status) VALUES(?,?,?,?)",
                    [student.id, student.class_id, attendanceDates[i], status]
                );
            }
        }
    }

    console.log("UK demo data added successfully.");
    console.log("Teacher password: teacher123");
    console.log("Student password: student123");
}

seedDemoData()
    .catch((err) => {
        console.log(err);
        process.exitCode = 1;
    })
    .finally(() => {
        db.close();
    });
