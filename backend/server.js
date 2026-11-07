const { registerUser, loginUser } = require("./api/auth/auth.js");

require("dotenv").config();

const { registerUser, loginUser } = require("./api/auth/auth.js");
const cors = require("cors");
const express = require("express");
const {
  getBoardP,
  postBoardP,
  getBoardsWithoutUserID,
} = require("./api/boardItems");
const {
  postNewTrip,
  getPastTrips,
  getUpcomingTrips,
  getAllTrips,
  deleteTrip,
  getFlight,
} = require("./api/trips/tripCalls.js");
const { addFlightWithDuffel } = require("./api/flights/addFlight");
const { getAirportRouteCode } = require("./api/flights/AirportRouteCode");
const { getAirportDetails } = require("./api/flights/airportDetails");
const { getSearchResults } = require("./api/searchBar/controllers.js");
const { getTripBoard } = require("./api/trips/tripBoard");
const { getMapMarkers, saveMapMarkers } = require("./api/map/map.js");

const port = 3000;
const api = express();

api.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
api.use(express.json());

api.get("/", (req, res, next) => {
  res.send("My database is working!");
});

//get
api.get("/api/board_items/:user_id/:trip_id", getBoardP);
api.get("/api/v2/board_items/:trip_id", getBoardsWithoutUserID);
api.get("/pasttrip", getPastTrips);
api.get("/upcomingtrip", getUpcomingTrips);
api.get("/api/airports/search", getAirportRouteCode);
api.get("/api/airports/:iataCode", getAirportDetails);
api.get("/api/:page/search", getSearchResults);
api.get("/api/trips/:tripId/board", getTripBoard);
api.get("/api/map/markers", getMapMarkers);
api.get("/alltrips",getAllTrips);

//post
api.post("/api/board_items", postBoardP);
api.post("/newtrip", postNewTrip);
api.post("/api/trips/:tripId/flights", addFlightWithDuffel);
api.post("/api/auth/register", registerUser);
api.post("/api/auth/login", loginUser);
api.post("/api/map/markers", saveMapMarkers);

//delete
api.delete("/deletetrip/:id", deleteTrip);

//errors
api.use((error, req, res, next) => {
  if (error.status === 400) {
    res.status(400).send({ error: "400 - bad request" });
  } else {
    next(error);
  }
});

api.use((error, req, res, next) => {
  if (error.status === 404) {
    res.status(404).send({ error: "404 - page not found" });
  } else {
    next(error);
  }
});

api.use((err, req, res, next) => {
  if (err.status && err.msg) {
    res.status(err.status).send({ error: err.msg });
  } else next(err);
});

api.use((error, req, res, next) => {
  console.log("This is an unhandled error! ->", error, "<- Error");
  res.status(500).send({ error: "Server error" });
});

api.listen(port, () => {
  console.log(`Server is now running on port ${port}`);
});
