require("dotenv").config(); //adding dotenv to hide password
const cors = require("cors");
const express = require("express");
const mysql = require("mysql2");

const app = express();
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`The server is running on port ${PORT}`);
});

app.use(express.json());
app.use(cors());

// creating a pool
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: process.env.password,
  database: "TripStack",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true, //added to normalize DATE from trips table
});

app.get("/", (req, res, next) => {
  res.send("The API is working");
  next();
});
