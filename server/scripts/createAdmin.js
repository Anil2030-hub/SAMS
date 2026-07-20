const bcrypt = require("bcrypt");
const db = require("../database/database");

async function createAdmin() {

    const fullname = "Administrator";

    const email = "admin@gmail.com";

    const password = "admin123";

    const role = "Admin";

    // Encrypt Password

    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert into Database

    db.run(

        `INSERT INTO users(fullname,email,password,role)

        VALUES(?,?,?,?)`,

        [fullname, email, hashedPassword, role],

        function(err){

            if(err){

                console.log(err.message);

            }else{

                console.log("Admin Created Successfully");

            }

            db.close();

        }

    );

}

createAdmin();