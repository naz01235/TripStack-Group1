require('dotenv').config();  //adding dotenv to hide password
const cors = require("cors")
const express = require("express");
const mysql = require("mysql2");

// creating a pool
const pool =mysql.createPool({
    host:'localhost',
    user:'root',
    password: process.env.password,
    database:'TravelStack',
    waitForConnections:true,
    connectionLimit:10,
    queueLimit:0
});

const port = 3000;
const api =express();

api.use(cors({
    origin: "http://localhost:5173"
}));

api.use(express.json());

api.get("/", (req, res) => {
  res.send("My database is working!");
});

// -------------------------------------------------GET request

api.get("/discovery",async(req,res) => {
    try {
        const [rows] = await pool.promise().query(
        `SELECT * FROM Discovery`
        );
        return res.status(200).json({
            message: "Data retrieved successfully",
            data : rows
        });
    } catch(error) {
        console.error("Error retrieving data:" ,error.message);
        return res.status(500).json({
            message:"Attempt to retrieve data failed"
        });
    }
});

// -------------------------------------------------POST request

api.post ("/discovery", async(req,res) => {
    const discovery = req.body;
    try {       //result hold information from the INSERT query like id automatically generated , affected row, info etc
        const [result] = await pool.promise().query(   
            `INSERT INTO Discovery                     
            (linked ,title,description,note,photos)  
            VALUES (?,?,?,?,?)`,
            [   
                discovery.linked,
                discovery.title,
                discovery.description,
                discovery.note,
                JSON.stringify(discovery.photos ?? [])  //photos are declared as files so need to be passed in this way
            ]
            
        );
        console.log("Insert result:",discovery)
        return res.status(201).json({
            message:"Data added successfully",
            id:result.insertId  //return the id automatically generated for future refernces
        });
    } catch(error) {
        console.error("Error inserting data:" , error.message);
        return res.status(500).json({
            message:"Saving data failed"
        });
    }
});




api.listen(port, () => {
    console.log(`Server is now running on port ${port}`);
})