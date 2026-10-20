require("dotenv").config(); //adding dotenv to hide password
const cors = require("cors");
const express = require("express");
const mysql = require("mysql2");

// creating a pool
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: process.env.password,
  database: "tripstack",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const port = 3000;
const api = express();

api.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

api.use(express.json());

api.get("/", (req, res) => {
  res.send("My database is working!");
});

// -------------------------------------------------GET request

api.get("/discovery", async (req, res) => {
  try {
    const [rows] = await pool.promise().query(`SELECT * FROM Discovery`);
    return res.status(200).json({
      message: "Data retrieved successfully",
      data: rows,
    });
  } catch (error) {
    console.error("Error retrieving data:", error.message);
    return res.status(500).json({
      message: "Attempt to retrieve data failed",
    });
  }
});

// -------------------------------------------------POST request

api.post("/discovery", async (req, res) => {
  const discovery = req.body;
  try {
    //result hold information from the INSERT query like id automatically generated , affected row, info etc
    const [result] = await pool.promise().query(
      `INSERT INTO Discovery                     
            (linked ,title,description,note,photos)  
            VALUES (?,?,?,?,?)`,
      [
        discovery.linked,
        discovery.title,
        discovery.description,
        discovery.note,
        JSON.stringify(discovery.photos ?? []), //photos are declared as files so need to be passed in this way
      ],
    );
    console.log("Insert result:", discovery);
    return res.status(201).json({
      message: "Data added successfully",
      id: result.insertId, //return the id automatically generated for future refernces
    });
  } catch (error) {
    console.error("Error inserting data:", error.message);
    return res.status(500).json({
      message: "Saving data failed",
    });
  }
});

api.listen(port, () => {
  console.log(`Server is now running on port ${port}`);
});

// GET CODE for trip boards, retrieves info for board items and loads them
api.get("/api/trips/:tripId/board", async (res, req) => {
  const { tripId } = req.params;
  try {
    const query = `
      SELECT b.*, f.flight_number, f.departure_airport, f.arrival_airport 
      FROM board_items b
      LEFT JOIN flight_details f ON b.item_id = f.item_id
      WHERE b.trip_id = ? 
      ORDER BY b.created_at DESC
    `;
    const [rows] = await pool.promise.query(query, [tripId]);
    return res.status(200).json(rows);
  } catch (error) {
    console.error("Error retrieving the board records:", error.message);
  }
});

// POST CODE for Microlink API, scraps data from links and shows thumbails, needed for add stack & boards
(api.post("/api/trips/:tripId/stacks"),
  async (req, res) => {
    const { tripId } = req.params;
    const { url, category, userId } = req.body;

    try {
      let title = "Bookmarked link";
      let description = "No description details passed.";
      let media_url = null;

      if (url) {
        try {
          const MicrolinkUrl = "https://microlink.io{encodeURIComponent(url)}";
          const scraperData = await fetch(microlinkUrl);
          const scraperRes = await scraperRes.json();

          if (scraperData.status === "success") {
            title = scraperData.data.title || title;
            description = scraperData.data.description || description;
            media_url = scraperData.data.image?.url || null;
          }
        } catch (scrapeErr) {
          console.warn("Link scraper could not connect");
        }
      }

      const [result] = await pool
        .promise()
        .query(
          "INSERT INTO board_items (trip_id, user_id, category, title, description, source_url, media_url) VALUES (?, ?, ?, ?, ?, ?, ?)",
          [
            tripId,
            userId || 1,
            category || "Activity",
            title,
            description,
            url || null,
            media_url,
          ],
        );

      return res.status(201).json({
        item_id: result.insertId,
        trip_id: parseInt(),
        category: category || "Activity",
        title,
        description,
        source_url: url || null,
        media_url,
        created_at: new Date(),
      });
    } catch (error) {
      console.log("", error.message);
      return res.status(500).json({});
    }
  });

// POST CODE for add flight, changed from Amadeus to duffel API because it's free

// DELETE CODE to remove a board item
api.delete("api/board-items/:itemId", async (req, res) => {
  const { itemId } = req.params;

  try {
    await pool
      .promise()
      .query("DELETE FROM board_items WHERE item_id = ?", [itemId]);
    return res.status(200).json({ message: "Card deleted successfully" });
  } catch {
    console.error("Error process deletion query:", error.message);
    return res.status().json({ error: "Failed to delete board item" });
  }
});

api.listen(port, () => {
  console.log(`Server is now running on port ${port}`);
});
