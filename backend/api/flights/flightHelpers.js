// split the logic between iata & addFlight
const extractIata = (str) => {
  if (!str) return "";
  const match = str.match(/\(([^)]+)\)/);
  return match?.[1]
    ? match[1].trim().toUpperCase()
    : str.trim().toUpperCase().substring(0, 3);
};

const fetchDuffelOffer = async (
  cleanOrigin,
  cleanDestination,
  departureDate,
  returnDate,
  fallbackText,
) => {
  if (!process.env.DUFFEL_API_KEY) {
    return { flightNumber: "Pending", apiDescription: fallbackText };
  }

  try {
    const slices = [
      {
        origin: cleanOrigin,
        destination: cleanDestination,
        departure_date: departureDate,
      },
    ];
    if (returnDate) {
      slices.push({
        origin: cleanDestination,
        destination: cleanOrigin,
        departure_date: returnDate,
      });
    }

    const response = await fetch("https://api.duffel.com/air/offer_requests", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.DUFFEL_API_KEY}`,
        "Duffel-Version": "v2",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: { slices, passengers: [{ type: "adult" }] },
      }),
    });

    if (response.ok) {
      const { data } = await response.json();
      if (data?.offers?.length > 0) {
        const topOffer = data.offers[0];
        const segments =
          topOffer.slices?.flatMap((s) => s.segments || []) || [];

        let flightNumber = "Pending";
        if (segments.length > 0) {
          const flightStrings = segments.map(
            (sg) =>
              `${sg.marketing_carrier.iata_code}-${sg.marketing_carrier_flight_number}`,
          );
          flightNumber = [...new Set(flightStrings)].join(" / ");
        }

        return {
          flightNumber,
          apiDescription: `Best test offer: £${topOffer.total_amount} through ${topOffer.owner.name}`,
        };
      }
    }
  } catch (apiErr) {
    console.warn("Duffel API fallback triggered:", apiErr.message);
  }

  return { flightNumber: "Pending", apiDescription: fallbackText };
};

module.exports = { extractIata, fetchDuffelOffer };
