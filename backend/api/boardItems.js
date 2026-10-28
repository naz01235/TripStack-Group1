const { pool } = require("../db-connection");

// ---------------------------GET request to retrieve from board items table
exports.getBoardP = async (req, res) => {
  try {
    const user = req.params.user_id;
    const trip = req.params.trip_id;
    const [rows] = await pool
      .promise()
      .query("SELECT * FROM board_items WHERE user_id = ? AND trip_id = ?", [
        user,
        trip,
      ]);
    console.log(rows);
    return res.status(200).json({
      data: rows,
    });
  } catch (error) {
    console.error("Error retrieving data:", error.message);
    return res.status(500).json({
      message: "Attempt to retrieve data failed",
    });
  }
};

// GET CODE for trip boards, retrieves info for board items and loads them
exports.getBoardS = async (req, res) => {
  const { tripId } = req.params;
  try {
    const query = `
      SELECT b.*, f.flight_number, f.departure_airport, f.arrival_airport 
      FROM board_items b
      LEFT JOIN flight_details f ON b.item_id = f.item_id
      WHERE b.trip_id = ? 
      ORDER BY b.created_at DESC
    `;
    const [rows] = await pool.promise().query(query, [tripId]);
    return res.status(200).json(rows);
  } catch (error) {
    console.error("Error retrieving the board records:", error.message);
  }
};

// --------------------POST request to insert into board items table
exports.postBoardP = async (req, res) => {
  const discovery = req.body;
  try {
    //result hold information from the INSERT query like id automatically generated , affected row, info etc
    const [result] = await pool.promise().query(
      `INSERT INTO board_items                     
            (trip_id,user_id,category,title,description,source_url,media_url)  
            VALUES (?,?,?,?,?,?,?)`,
      [
        discovery.trip_id,
        discovery.user_id,
        discovery.category,
        discovery.title,
        discovery.description,
        discovery.source_url,
        discovery.media_url,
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
};

exports.postBoardS = async (req, res) => {
  const { tripId } = req.params;
  const { url, category, userId } = req.body;

  try {
    let title = "Bookmarked link";
    let description = "No description details passed.";
    let media_url = null;

    if (url) {
      try {
        const microlinkUrl = `https://microlink.io/?url=$/{encodeURIComponent(url)}`;
        const scraperData = await fetch(microlinkUrl);
        const scraperRes = await scraperData.json();

        if (scraperRes.status === "success") {
          title = scraperRes.data.title || title;
          description = scraperRes.data.description || description;
          media_url = scraperRes.data.image?.url || null;
        }
      } catch (scrapeErr) {
        console.warn("Link scraper could not connect", scrapeErr.message);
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
      trip_id: parseInt(tripId),
      category: category || "Activity",
      title,
      description,
      source_url: url || null,
      media_url,
      created_at: new Date(),
    });
  } catch (error) {
    console.log("Error inserting new stack data:", error.message);
    return res.status(500).json({ error: "Saving new stack data failed" });
  }
};

// DELETE CODE to remove a board item
exports.deleteBoardItemById = async (req, res) => {
  const { itemId } = req.params;

  try {
    const [result] = await pool
      .promise()
      .query("DELETE FROM board_items WHERE item_id = ?", [itemId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Board item cannot be found" });
    }
    return res.status(200).json({ message: "board item deleted successfully" });
  } catch (error) {
    console.error("Error process deletion query:", error.message);
    return res.status().json({ error: "Failed to delete board item" });
  }
};
