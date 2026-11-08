function validateMarkerData(markers) {
  if (!Array.isArray(markers)) {
    return { isValidate: false, error: "Markers required to be an array" };
  }

  for (const marker of markers) {
    const [latitude, longitude] = marker.position || [];

    if (
      !marker.name ||
      !Number.isFinite(Number(latitude)) ||
      !Number.isFinite(Number(longitude)) ||
      Number(latitude) < -90 ||
      Number(latitude) > 90 ||
      Number(longitude) < -180 ||
      Number(longitude) > 180
    ) {
      return res.status(400).send({
        error: "Marker data not valid",
      });
    }
  }
  return { isValid: true };
}

module.exports = { validateMarkerData };
