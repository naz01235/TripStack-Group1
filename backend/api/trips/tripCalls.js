const { pool } = require("../../db-connection");

const { isValidDate } = require("../dates/dateValidator");

// --------------------------------- GET request for past trips
exports.getPastTrips = async (req, res) => {
  try {
    const [rows] = await pool.promise().query(
      `SELECT * FROM trips
      WHERE end_date < CURRENT_DATE
      ORDER BY start_date DESC`,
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
};

// ---------------------------------Post request for new trip

exports.postNewTrip = async (req, res) => {
  const newTrip = req.body;

  // this is to validate the start date, to stop past dates being selected
  if (newTrip.start_date && isValidDate(newTrip.start_date)) {
    return res.status(400).json({
      message: "Creating new trip failed",
      error: "Start date cannot be a past date",
    });
  }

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
};

// --------------------------------- GET request for upcoming trips

exports.getUpcomingTrips = async (req, res) => {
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
};

//these can be refactored into one /trip/:id call.
// ----------------------------DELETE from past trip

exports.deletePastTrip = async (req, res) => {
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
};

// ---------------------------DELETE from upcoming trip

exports.deleteUpcomingTrip = async (req, res) => {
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
};
