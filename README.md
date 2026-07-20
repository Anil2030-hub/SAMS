# Student Attendance Management System (SAMS)

## Project Overview

The Student Attendance Management System (SAMS) is a web-based application developed to automate the attendance management process in educational institutions. The system provides role-based access for administrators, teachers, and students, allowing efficient attendance recording, report generation, and attendance monitoring.

The application has been developed using HTML, CSS, JavaScript, Node.js, Express.js, SQLite, and EJS template engine.

---

# Technology Stack

## Frontend

- HTML5
- CSS3
- JavaScript
- EJS Template Engine

## Backend

- Node.js
- Express.js

## Database

- SQLite

## Authentication

- Express Session
- bcrypt Password Hashing

---

# Software Requirements

Before running the project, install the following software:

- Node.js (LTS Version)
- Visual Studio Code
- Git
- SQLite Viewer Extension (VS Code)
- Google Chrome

---

# Project Structure

```
Student-Attendance-System
│
├── server
│   │
│   ├── controllers
│   ├── routes
│   ├── middleware
│   ├── database
│   ├── public
│   │      ├── css
│   │      ├── js
│   │      └── images
│   ├── views
│   ├── scripts
│   ├── app.js
│   ├── package.json
│   └── package-lock.json
│
├── documentation
├── screenshots
├── testing
├── user-guide
└── README.md
```

---

# Installation Guide

## Step 1

Clone the repository.

```
git clone <repository-url>
```

or download the project ZIP file.

---

## Step 2

Open the project in Visual Studio Code.

```
File
→ Open Folder
→ Student-Attendance-System
```

---

## Step 3

Open the terminal.

Move to the server folder.

```
cd server
```

---

## Step 4

Initialize Node.js (only if package.json does not exist)

```
npm init -y
```

---

# Install Required Libraries

Install the required packages one by one.

### Express

```
npm install express
```

### SQLite

```
npm install sqlite3
```

### Body Parser

```
npm install body-parser
```

### Session Management

```
npm install express-session
```

### Password Encryption

```
npm install bcrypt
```

### EJS

```
npm install ejs
```

### CSV Export

```
npm install json2csv
```

### PDF Export

```
npm install pdfkit
```

### Development Server

```
npm install --save-dev nodemon
```

---

# Verify Installation

After installation, package.json should contain dependencies similar to:

```
express
sqlite3
bcrypt
express-session
body-parser
ejs
json2csv
pdfkit
```

---

# Database Setup

The project uses SQLite as the relational database.

Database file:

```
server/database/attendance.db
```

The database is automatically created when the application starts for the first time.

Database connection is configured in:

```
server/database/database.js
```

---

# Database Tables

The application contains three tables.

## Users

Stores administrator, teacher and student accounts.

```
id
fullname
email
password
role
class_id
```

---

## Classes

Stores class information.

```
id
classname
teacher_id
```

---

## Attendance

Stores attendance records.

```
id
student_id
class_id
attendance_date
status
```

---

# Creating the First Administrator

The system does not include a public registration page.

Create the first administrator account by running:

```
node scripts/createAdmin.js
```

Default administrator credentials:

Email

```
admin@gmail.com
```

Password

```
admin123
```

---

# Running the Application

Move to the server directory.

```
cd server
```

Start the application.

```
node app.js
```

or using Nodemon.

```
npx nodemon app.js
```

Server starts at:

```
http://localhost:3000
```

Open the application in a web browser.

```
http://localhost:3000/login
```

---

# User Roles

## Administrator

Administrator can:

- Login
- Manage Teachers
- Manage Students
- Manage Classes
- View Attendance Reports
- Logout

---

## Teacher

Teacher can:

- Login
- View Assigned Classes
- Mark Attendance
- Save Attendance
- Logout

---

## Student

Student can:

- Login
- View Attendance
- View Attendance Percentage
- Logout

---

# Authentication

Authentication is implemented using:

- Express Session
- bcrypt Password Encryption

Passwords are encrypted before being stored in SQLite.

Sessions remain active until the user logs out.

---

# Reports

The application supports:

- Student Attendance Report
- Class Attendance Report
- CSV Export
- PDF Export

---

# Features

- User Login
- Session Authentication
- Role-Based Access
- Teacher Management
- Student Management
- Class Management
- Attendance Management
- Attendance Reports
- CSV Export
- PDF Export
- SQLite Database
- Responsive User Interface

---

# Testing

The application should be tested for:

- Login Authentication
- User Management
- Attendance Recording
- Report Generation
- CSV Export
- PDF Export
- Session Management

---

# Troubleshooting

## Database Error

Delete the existing database.

```
server/database/attendance.db
```

Restart the application.

```
node app.js
```

---

## User Not Found

Create the administrator account again.

```
node scripts/createAdmin.js
```

---

## Port Already in Use

Terminate the running Node.js process and restart the application.

---

# Author

Student Attendance Management System

Developed as an Individual Project for the Final Dissertation module.

---

# License

This project has been developed for academic purposes only.