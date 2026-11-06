const { isValidDate } = require("../utils/dates/dateValidator");
const { pool } = require("../../db-connection");
const { extractIata, fetchDuffelOffer } = require("./flightHelpers");

exports.addFlightWithDuffel = async (req, res, next) => {
  const { tripId } = req.params;
  const {
    originCode,
    destinationCode,
    departureDate,
    returnDate,
    price,
    notes,
    userId,
  } = req.body;

  const cleanOrigin = extractIata(originCode);
  const cleanDestination = extractIata(destinationCode);

  if (cleanOrigin.length !== 3 || cleanDestination.length !== 3) {
    return res
      .status(400)
      .json({ error: "Please enter valid 3-letter airport codes (e.g. LHR)." });
  }
  if (
    (departureDate && !isValidDate(departureDate)) ||
    (returnDate && !isValidDate(returnDate))
  ) {
    return res.status(400).json({ error: "Dates cannot be a past date" });
  }
  if (
    departureDate &&
    returnDate &&
    new Date(returnDate) < new Date(departureDate)
  ) {
    return res
      .status(400)
      .json({ error: "Return date cannot be before the departure date" });
  }

  try {
    const defaultText = `Flight route from ${originCode} to ${destinationCode}`;
    const { flightNumber, apiDescription } = await fetchDuffelOffer(
      cleanOrigin,
      cleanDestination,
      departureDate,
      returnDate,
      defaultText,
    );

    const mergedDescription = notes
      ? `${notes} (${apiDescription})`
      : apiDescription;
    const connection = await pool.promise().getConnection();

    try {
      await connection.beginTransaction();

      const [boardResult] = await connection.query(
        "INSERT INTO board_items (trip_id, user_id, category, title, description) VALUES (?, ?, 'Flight', ?, ?)",
        [
          tripId,
          userId || 1,
          `Flight route to ${cleanDestination}`,
          mergedDescription,
        ],
      );

      const newItemId = boardResult.insertId;
      const formattedPrice = price ? parseFloat(price).toFixed(2) : null;

      await connection.query(
        "INSERT INTO flight_details (board_item_id, flight_number, departure_airport, arrival_airport, departure_date, arrival_date, price, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [
          newItemId,
          String(flightNumber).substring(0, 50),
          cleanOrigin,
          cleanDestination,
          departureDate,
          returnDate || departureDate,
          formattedPrice,
          notes,
        ],
      );

      await connection.commit();

      return res.status(201).json({
        item_id: newItemId,
        trip_id: parseInt(tripId),
        category: "Flight",
        title: `Flight route to ${cleanDestination}`,
        description: mergedDescription,
        flight_number: flightNumber,
        departure_airport: cleanOrigin,
        arrival_airport: cleanDestination,
        price: formattedPrice ? parseFloat(formattedPrice) : null,
        created_at: new Date(),
      });
    } catch (dbErr) {
      await connection.rollback();
      throw dbErr;
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error("Critical server failure:", error.message);
    return res.status(500).json({ error: "Processing flight data failed" });
  }
};
