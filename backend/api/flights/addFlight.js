const { isValidDate } = require("../utils/dates/dateValidator");
const { pool } = require("../../db-connection");

// POST CODE for add flight
exports.addFlightWithDuffel = async (req, res, next) => {
  const { tripId } = req.params;
  const {
    originCode, // From: "London" on wireframe
    destinationCode, // To: "Tokyo" on wireframe
    departureDate, // From Date: "2026-10-12" YYYY/DD/MM
    returnDate, // To Date: "2026-10-22"
    price,
    notes, // Notes box
    userId,
  } = req.body;

  const extractIata = (str) => {
    if (!str) return "";
    const match = str.match(/\(([^)]+)\)/);
    if (match && match[1]) return match[1].trim().toUpperCase();
    return str.trim().toUpperCase().substring(0, 3);
  };

  const cleanOrigin = extractIata(originCode);
  const cleanDestination = extractIata(destinationCode);

  if (cleanOrigin.length !== 3 || cleanDestination.length !== 3) {
    return res
      .status(400)
      .json({ error: "Please enter valid 3-letter airport codes (e.g. LHR)." });
  }

  if (departureDate && !isValidDate(departureDate)) {
    return res
      .status(400)
      .json({ error: "Departure date cannot be a past date" });
  }

  if (returnDate && !isValidDate(returnDate)) {
    return res.status(400).json({ error: "Return date cannot be a past date" });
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
    let flightNumber = "Pending";
    let apiDescription = `Flight route from ${originCode} to ${destinationCode}`;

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
                    origin: cleanOrigin,
                    destination: cleanDestination,
                    departure_date: departureDate,
                  },
                  ...(returnDate
                    ? [
                        {
                          origin: cleanDestination,
                          destination: cleanOrigin,
                          departure_date: returnDate,
                        },
                      ]
                    : []),
                ],
                passengers: [{ type: "adult" }], // ignore this, this is for duffel
              },
            }),
          },
        );

        if (!response.ok) {
          const rawErrText = await response.text();
          throw new Error(`HTTP ${response.status}: ${rawErrText}`);
        }

        const data = await response.json();

        if (data.data?.offers?.length > 0) {
          const topOffer = data.data.offers[0];
          const segments =
            topOffer.slices?.flatMap((s) => s.segments || []) || [];
          if (segments.length > 0) {
            const flightStrings = segments.map(
              (sg) =>
                `${sg.marketing_carrier.iata_code}-${sg.marketing_carrier_flight_number}`,
            );

            const uniqueFlights = [...new Set(flightStrings)];
            flightNumber = uniqueFlights.join(" / ");
          }
          apiDescription = `Best test offer: £${topOffer.total_amount} through ${topOffer.owner.name}`;
        }
      } catch (apiErr) {
        console.warn(
          "Could not fetch Duffel api data, falling back to manual details:",
          apiErr.message,
        );

        flightNumber = "Pending";
      }
    }

    const mergedDescription = notes
      ? `${notes} (${apiDescription})`
      : apiDescription;

    const connection = await pool.promise().getConnection();

    try {
      await connection.beginTransaction();

      const [boardResult] = await connection.query(
        "INSERT INTO board_items (trip_id, user_id, category, title, description) VALUES (?, ?, ?, ?, ?)",
        [
          tripId,
          userId || 1,
          "Flight",
          `Flight route to ${cleanDestination}`,
          mergedDescription,
        ],
      );

      const newItemId = boardResult.insertId;
      const formattedPrice = price ? parseFloat(price).toFixed(2) : null;
      const validArrivalDate =
        returnDate && returnDate.trim() !== "" ? returnDate : departureDate;

      const safeFlightNumberString = String(flightNumber || "Pending");

      await connection.query(
        "INSERT INTO flight_details (board_item_id, flight_number, departure_airport, arrival_airport, departure_date, arrival_date, price, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [
          newItemId || null,
          safeFlightNumberString.substring(0, 50) || "Pending",
          cleanOrigin || "",
          cleanDestination || "",
          departureDate || null,
          validArrivalDate || null,
          formattedPrice || null,
          notes || null,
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
    console.error("Critical database transaction failure:", error.message);
    return res.status(500).json({ error: "Processing flight data failed" });
  }
};
