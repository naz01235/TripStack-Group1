// POST CODE for add flight, changed from Amadeus to duffel API because it's free
exports.addFlightWithDuffel = async (req, res) => {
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
};
