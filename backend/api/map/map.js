const { pool } = require("../../db-connection");
const TEST_USER_ID = 1;
const TEST_TRIP_ID = 1;

//GET: Get saved map markers

exports.getMapMarkers = async (req, res, next) => {
  try {
    const [markers] = await pool.promise().query(
      `SELECT marker_id, place_name, latitude, longitude, osm_type, osm_id
             FROM map_markers
             WHERE user_id = ? and trip_id = ?`,
      [TEST_USER_ID, TEST_TRIP_ID],
    );

    const mapMarkers = markers.map((marker) => ({
      id: marker.marker_id,
      name: marker.place_name,
      position: [Number(marker.latitude), Number(marker.longitude)],
      osm_type: marker.osm_type,
      osm_id: marker.osm_id,
    }));

    res.status(200).send(mapMarkers);
  } catch (error) {
    next(error);
  }
};

// POST: Save map markers

exports.saveMapMarkers = async (req, res, next) => {
  const { markers } = req.body;

  if (!Array.isArray(markers)) {
    return res.status(400).send({
      error: "Markers required to be an array",
    });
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

  const connection = await pool.promise().getConnection();

  try {
    await connection.beginTransaction();

    await connection.query(
      `DELETE FROM map_markers WHERE user_id = ? AND trip_id = ?`,
      [TEST_USER_ID, TEST_TRIP_ID],
    );

    for (const marker of markers) {
      await connection.query(
        `INSERT INTO map_markers (user_id, trip_id, place_name, latitude, longitude, osm_type, osm_id)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,

        [
          TEST_USER_ID,
          TEST_TRIP_ID,
          marker.name,
          marker.position[0],
          marker.position[1],
          marker.osm_type || null,
          marker.osm_id || null,
        ],
      );
    }

    await connection.commit();

    res.status(200).send({
      message: "Map successfully saved",
    });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};
