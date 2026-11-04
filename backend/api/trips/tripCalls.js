const { pool } = require("../../db-connection");

const { isValidDate } = require("../dates/dateValidator");

// --------------------------------- GET request for past trips
exports.getPastTrips = async (req, res) => {
  try {
    const [rows] = await pool
      .promise()
      .query(
        `SELECT * 
        FROM trips 
        WHERE start_date < CURRENT_DATE 
        ORDER BY start_date ASC`,
      );
    // no pastcoming trips found
    if (rows.length === 0) {
      return res.status(200).json({
        message: "No past trips found",
        pastTrips:[],
      });
    }  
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
    // destination name required
    if (!newTrip.destination_name || !newTrip.destination_name.trim()) {
      return res.status(400).json({
        message: "Destination name is required",
      });
    }
    // start date required
    if (!newTrip.start_date) {
      return res.status(400).json({
        message: "You must insert start date",
      })
    }
    //end date required
    if (!newTrip.end_date) {
      return res.status(400).json({
        message: "You must insert end date",
      })
    }
    // date validation condition
    if (new Date(newTrip.end_date) < new Date(newTrip.start_date)) {
      return res.status(400).json({
        message: "End date cannot be earlier than start date",
      });
    }
    // all fields required
    if (Object.keys(newTrip).length === 0) {
      return res.status(400).json({
        message: "You must insert values"
      });
    }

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
    // return success responce
    console.log("New Trip detatils:", newTrip);
    return res.status(201).json({
      message: "New Trip created successfully",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error creating new trip:", error);
    // duplicate code error
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "This trip already exists",
      });
    }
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
        `SELECT * 
        FROM trips 
        WHERE start_date > CURRENT_DATE 
        ORDER BY start_date ASC`,
      );
    // no upcoming trips found
    if (rows.length === 0) {
      return res.status(200).json({
        message: "No upcoming trips found",
        upTrips:[],
      });
    }  
    // return upcoming trips
    console.log("Upcoming trips:", rows);
    res.status(200).json({
      message: "Upcoming trips retrieved successfully",
      upTrips: rows,
    });
  } catch (error) {
    console.error("Error:", error);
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
    // check if trip id is provided , if is digit and positive
    if (!tripId || !/^\d+$/.test(tripId) || Number(tripId)<=0) {
      return res.status(400).json({
        message : "Invalid trip id",
      });
    }
    const [result] = await pool
      .promise()
      .query(
        `DELETE 
        FROM trips 
        WHERE trip_id = ?",
        [tripId])`
      );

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
    // check if trip id is provided , if is digit and positive
    if (!tripId || !/^\d+$/.test(tripId) || Number(tripId)<=0) {
      return res.status(400).json({
        message : "Invalid trip id",
      });
    }
    const [result] = await pool
      .promise()
      .query(
        `DELETE 
        FROM trips 
        WHERE trip_id = ?", 
        [tripId]`
      );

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
