const express = require("express");
const session = require("express-session");
const path = require("path");
const crypto = require("crypto");
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const app = express();
const adminRoutes = require("./routes/adminRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const studentRoutes = require("./routes/studentRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const reportRoutes = require("./routes/reportRoutes");
const sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");
// =============================
// View Engine
// =============================
app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));

// =============================
// Middleware
// =============================
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

// =============================
// Session
// =============================
app.use(
    session({
        secret: sessionSecret,
        resave: false,
        saveUninitialized: false,
    })
);

// =============================
// Routes
// =============================

app.get("/", (req, res) => {
    res.redirect("/login");
});


app.use("/", authRoutes);
app.use("/", dashboardRoutes);
app.use("/", adminRoutes);
app.use("/", attendanceRoutes);
app.use("/", studentRoutes);
app.use("/", teacherRoutes);
app.use("/", reportRoutes);
// =============================

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`);
});
