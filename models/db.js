const mysql = require("mysql2");
require("dotenv").config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST,      // e.g., localhost
    user: process.env.DB_USER,      // e.g., root
    password: process.env.DB_PASSWORD,  // usually empty ""
    database: process.env.DB_NAME   // <-- Make sure this matches your DB name
});

connection.connect((err) => {
    if (err) {
        console.error("Error connecting to MySQL: ", err);
        return;
    }
    console.log("Connected to MySQL database!");
});

module.exports = connection;
