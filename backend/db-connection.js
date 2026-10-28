require("dotenv").config(); //adding dotenv to hide password
const mysql = require("mysql2");

exports.pool = mysql.createPool({
  host: "localhost",
  user: `${process.env.DBUSER}`, //add your user to your .env
  password: `${process.env.DBPASSWORD}`, //add your password to your .env
  database: `${process.env.DBNAME}`, //add your database name to your .env
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true, //added to normalize DATE from trips table
});
