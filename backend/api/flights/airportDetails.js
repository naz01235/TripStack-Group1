exports.getAirportDetails = async (req, res) => {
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
};
