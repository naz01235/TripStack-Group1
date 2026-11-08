const { pool } = require("../../db-connection");

// This decide what kind of card the page should show
function getItemType(row) {
  if (row.category === "Flight") {
    return "flight";
  }
  if (row.media_url) {
    return "image";
  }
  if (row.source_url) {
    return "link";
  }
  return "note";
}

// This is to show a friendly site name on the card
function getSourceName(url) {
  if (!url) return null;

  try {
    const hostname = new URL(url).hostname.toLowerCase();

    if (hostname.includes("instagram.com")) return "Instagram";
    if (hostname.includes("tiktok.com")) return "TikTok";
    if (hostname.includes("youtube.com") || hostname === "youtu.be") return "YouTube";
    if (hostname.includes("pinterest.")) return "Pinterest";
    if (hostname.includes("facebook.com")) return "Facebook";
    if (hostname.includes("booking.com")) return "Booking.com";

    return "Website";
  } catch {
    return null;
  }
}


exports.getTripBoard = async (req, res) => {
  // the number in the URL: /api/trips/1/board  ->  tripId is "1"
  const tripId = req.params.tripId;

  // validation: stop if the trip id is not a number
  if (isNaN(tripId)) {
    return res.status(400).json({ message: "Invalid trip id" });
  }

  try {
    // 1. Get the trip (for the page header)
    const [tripRows] = await pool
      .promise()
      .query(
        "SELECT trip_id, destination_name, start_date, end_date FROM trips WHERE trip_id = ?",
        [tripId],
      );

    // no trip with this id
    if (tripRows.length === 0) {
      return res.status(404).json({ message: "Trip not found" });
    }

    // 2. Get the board items. LEFT JOIN adds the flight details when they exist.
    const [itemRows] = await pool.promise().query(
      `SELECT b.item_id, b.category, b.title, b.description,
              b.source_url, b.media_url, b.created_at,
              f.departure_airport, f.arrival_airport,
              f.departure_date, f.arrival_date
       FROM board_items b
       LEFT JOIN flight_details f ON f.board_item_id = b.item_id
       WHERE b.trip_id = ?
       ORDER BY b.created_at DESC`,
      [tripId],
    );

    const trip = tripRows[0];

    // 3. Turn each database row into the shape DiscoveryCard expects
    const items = [];

    for (const row of itemRows) {
      let route = null;
      let dates = null;

      // only flights have these values
      if (row.departure_airport && row.arrival_airport) {
        route = row.departure_airport + " - " + row.arrival_airport;
        dates = row.departure_date + " - " + row.arrival_date;
      }
      items.push({
        id: row.item_id,
        type: getItemType(row),
        category: row.category,
        title: row.title,
        description: row.description,
        url: row.source_url,
        imageUrl: row.media_url,
        source: getSourceName(row.source_url),
        route: route,
        dates: dates,
        createdAt: row.created_at,
      });
    }
    //Sending everything back to the page
    return res.status(200).json({
      trip: {
        id: trip.trip_id,
        destination: trip.destination_name,
        startDate: trip.start_date,
        endDate: trip.end_date,
        itemCount: items.length,
      },
      items: items,
    });
  } catch (error) {
    console.error("Error retrieving trip board:", error.message);
    return res.status(500).json({ message: "Failed to retrieve trip board" });
  }
};
