require("dotenv").config(); //adding dotenv to hide password
const cors = require("cors");
const express = require("express");
const mysql = require("mysql2");

// creating a pool
const pool = mysql.createPool({
  host: "localhost",
  user: process.env.user, //add your user to your .env
  password: process.env.password, //add your password to your .env
  database: process.env.database, //add your database name to your .env
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true, //added to normalize DATE from trips table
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

// ---------------------------GET request to retrieve from board items table

api.get("/board_items/:user_id/:trip_id", async (req, res) => {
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

// --------------------POST request to insert into board items table

api.post("/board_items", async (req, res) => {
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
});

// ---------------------------------Post request for new trip

api.post("/newtrip", async (req, res) => {
  const newTrip = req.body;
  try {
    const [result] = await pool.promise().query(
      `INSERT INTO trips 
      (destination_name,start_date,end_date,description_text) 
      VALUES (?,?,?,?)`,
      [
        newTrip.destination_name,
        newTrip.start_date || null,
        newTrip.end_date || null,
        newTrip.description_text,
      ],
    );
    console.log("New Trip detatils:", newTrip);
    return res.status(201).json({
      message: "New Trip created successfully",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error creting new trip:", error.message);
    return res.status(500).json({
      message: "Creating new trip failed",
    });
  }
});

// --------------------------------- GET request for past trips

api.get("/pasttrip", async (req, res) => {
  try {
    const [rows] = await pool
      .promise()
      .query(
        "SELECT * FROM trips WHERE start_date < CURRENT_DATE ORDER BY start_date ASC",
      );
    console.log("Past trips:", rows);
    res.status(200).json({
      message: "Past trips retrieved successfully",
      pastTrips: rows,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      message: "Failed to retrieve past trips",
    });
  }
});

// --------------------------------- GET request for upcoming trips

api.get("/upcomingtrip", async (req, res) => {
  try {
    const [rows] = await pool
      .promise()
      .query(
        "SELECT * FROM trips WHERE start_date > CURRENT_DATE ORDER BY start_date ASC",
      );
    console.log("Upcoming trips:", rows);
    res.status(200).json({
      message: "Upcoming trips retrieved successfully",
      upTrips: rows,
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(500).json({
      message: "Failed to retrieve upcoming trips",
    });
  }
});

//----------------------------------------DELETE------------
// ----------------------------DELETE from past trip

api.delete("/pasttrip/:id", async (req, res) => {
  const tripId = req.params.id;

  try {
    const [result] = await pool
      .promise()
      .query("DELETE FROM trips WHERE trip_id = ?", [tripId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    return res.status(200).json({
      message: "Trip deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting trip:", error.message);

    return res.status(500).json({
      message: "Deleting trip failed",
    });
  }
});

// ---------------------------DELETE from upcoming trip

api.delete("/upcomingtrip/:id", async (req, res) => {
  const tripId = req.params.id;

  try {
    const [result] = await pool
      .promise()
      .query("DELETE FROM trips WHERE trip_id = ?", [tripId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Trip not found",
      });
    }

    return res.status(200).json({
      message: "Trip deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting trip:", error.message);

    return res.status(500).json({
      message: "Deleting trip failed",
    });
  }
});
//----------------------------------------------------------

api.listen(port, () => {
  console.log(`Server is now running on port ${port}`);
});

// commenting this out for now, was testing api's
// GET CODE for trip boards, retrieves info for board items and loads them
api.get("/api/trips/:tripId/board", async (req, res) => {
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
});

// POST CODE for Microlink API, scraps data from links and shows thumbails, needed for add stack & boards
api.post("/api/trips/:tripId/stacks", async (req, res) => {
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
});

// POST CODE for add flight, changed from Amadeus to duffel API because it's free
api.post("/api/trips/:tripId/flights", async (req, res) => {
  const { tripId } = req.params;
  const {
    originCode, // From: "London" on wireframe
    destinationCode, // To: "Tokyo" on wireframe
    departureDate, // From Date: "2026-10-12" remember dates are the other way around ME
    returnDate, // To Date: "2026-10-22"
    price, // Price input
    notes, // Notes box
    userId,
  } = req.body;

  try {
    let flightNumber = "DF-77";
    let apiDescription = `Flight search from ${originCode} to ${destinationCode}`; // Fixed: Changed to backticks

    // api test request using api token
    if (process.env.DUFFEL_API_KEY) {
      try {
        const response = await fetch(
          "https://api.duffel.com/air/offer_requests",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${process.env.DUFFEL_API_KEY}`,
              "Duffel-Version": "v2",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              data: {
                slices: [
                  {
                    origin: originCode,
                    destination: destinationCode,
                    departure_date: departureDate,
                  },
                  {
                    origin: destinationCode,
                    destination: originCode,
                    departure_date: returnDate,
                  },
                ],
                passengers: [{ type: "adult" }],
                cabin_class: "economy",
              },
            }),
          },
        );

        const data = await response.json();

        if (data.data?.offers?.length > 0) {
          const firstOffer = data.data.offers[0];
          const firstSegment = firstOffer.slices?.[0]?.segments?.[0];
          if (firstSegment) {
            flightNumber = `${firstSegment.marketing_carrier.iata_code}-${firstSegment.marketing_carrier_flight_number}`;
          }
          apiDescription = `Best test offer: £${firstOffer.total_amount} through ${firstOffer.owner.name}`;
        }
      } catch (apiErr) {
        console.warn(
          "Could not fetch Duffel api data, default test values will be used:",
          apiErr.message,
        );
      }
    }

    const mergedDescription = notes
      ? `${notes} (${apiDescription})`
      : apiDescription;

    const [boardResult] = await pool
      .promise()
      .query(
        'INSERT INTO board_items (trip_id, user_id, category, title, description) VALUES (?, ?, "Flight", ?, ?)',
        [
          tripId,
          userId || 1,
          `Flight route to ${destinationCode}`,
          mergedDescription,
        ],
      );

    const newItemId = boardResult.insertId;

    await pool
      .promise()
      .query(
        "INSERT INTO flight_details (item_id, flight_number, departure_airport, arrival_airport, departure_date, arrival_date) VALUES (?, ?, ?, ?, ?, ?)",
        [
          newItemId,
          flightNumber,
          originCode,
          destinationCode,
          departureDate,
          returnDate,
          price || null,
        ],
      );

    return res.status(201).json({
      item_id: newItemId,
      trip_id: parseInt(tripId),
      category: "Flight",
      title: `Flight route to ${destinationCode}`,
      description: mergedDescription,
      flight_number: flightNumber,
      departure_airport: originCode,
      arrival_airport: destinationCode,
      price: price || null,
      created_at: new Date(),
    });
  } catch (error) {
    console.error(
      "Duffel or database has failed transaction process:",
      error.message,
    );
    return res.status(500).json({ error: "Processing flight data failed" });
  }
});

// GET ROUTE CODE to search for airports
api.get("/api/airports/search", async (req, res) => {
  const { query } = req.query;

  if (!query || query.length < 2) {
    return res
      .status(400)
      .json({ error: "Query must be at least 2 characters" });
  }

  if (!process.env.DUFFEL_API_KEY) {
    return res.status(500).json({
      error: "Duffel API missing from configuration, ensure you API key",
    });
  }

  const apiKey = process.env.DUFFEL_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Duffel API key missing from configuration, check .env",
    });
  }

  try {
    const response = await fetch(
      `https://api.duffel.com/places/suggestions?query=${encodeURIComponent(query)}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${process.env.DUFFEL_API_KEY}`,
          "Duffel-Version": "v2",
          "Content-Type": "application/json",
        },
      },
    );

    if (!response.ok) {
      throw new Error("Duffel API returned status: ${response.status}");
    }

    const result = await response.json();

    const locations = (result.data || [])
      .filter((place) => place.iata_code)
      .map((place) => ({
        iata_code: place.iata_code,
        name: place.name,
        city_name: place.city_name || place.city?.name || place.name,
      }));
    return res.status(200).json(locations);
  } catch (error) {
    console.error("Duffel autocomplete search failed:", error.message);
    return res
      .status(500)
      .json({ error: "Failed to fetch airport suggestions" });
  }
});

// GET ROUTE CODE to fetch airport details using 3-letter IATA code
api.get("/api/airports/:iataCode", async (req, res) => {
  const { iataCode } = req.params;

  if (!process.env.DUFFEL_API_KEY) {
    return res.status(500).json({ error: "Duffel API key is not configured" });
  }
  try {
    const response = await fetch(`https://duffel.com{iataCode.toUpperCase()}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${process.env.DUFFEL_API_KEY}`,
        "Duffel-Version": "v2",
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      if (response.status === 400) {
        return res
          .status(404)
          .json({ error: "Airport code could not be found" });
      }
      throw new Error("Duffel responded with status: ${response.status}");
    }

    const data = await response.json();

    return res.status(200).json({
      iata_code: data.data.iata_code,
      name: data.data.name,
      city_name: data.data.city?.name || "Unknown city",
      country: data.data.iata_country_code,
      time_zone: data.data.time_zone,
    });
  } catch (error) {
    console.error("Error retrieving airport info:", error.message);
    return res.status(500).json({ error: "Failed to fetch airport info" });
  }
});

// DELETE CODE to remove a board item
api.delete("/api/board-items/:itemId", async (req, res) => {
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
});

api.listen(port, () => {
  console.log(`Server is now running on port ${port}`);
});
