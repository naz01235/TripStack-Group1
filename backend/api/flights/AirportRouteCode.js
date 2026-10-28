// GET ROUTE CODE to search for airports

exports.getAirportRouteCode = async (req, res) => {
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
};
