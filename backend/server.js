const cors = require("cors");
const express = require("express");
const {
  getBoardP,
  postBoardP,
  getBoardS,
  postBoardS,
  deleteBoardItemById,
} = require("./api/boardItems");
const {
  postNewTrip,
  getPastTrips,
  getUpcomingTrips,
  deletePastTrip,
  deleteUpcomingTrip,
  getFlight,
} = require("./api/trips/tripCalls.js");
const { addFlightWithDuffel } = require("./api/flights/addFlight");
const { getAirportRouteCode } = require("./api/flights/AirportRouteCode");
const { getAirportDetails } = require("./api/flights/airportDetails");

const port = 3000;
const api = express();

api.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
api.use(express.json());

api.get("/", (req, res) => {
  res.send("My database is working!");
});

//get
api.get("/api/board_items/:user_id/:trip_id", getBoardP);
api.get("/pasttrip", getPastTrips);
api.get("/upcomingtrip", getUpcomingTrips);
api.get("/api/trips/:tripId/board", getBoardS);
api.get("/api/airports/search", getAirportRouteCode);
api.get("/api/airports/:iataCode", getAirportDetails);

//post
api.post("/api/board_items", postBoardP);
api.post("/newtrip", postNewTrip);
api.post("/api/trips/:tripId/stacks", postBoardS);
api.post("/api/trips/:tripId/flights", addFlightWithDuffel);

//delete
api.delete("/api/board-items/:itemId", deleteBoardItemById);
api.delete("/pasttrip/:id", deletePastTrip);
api.delete("/upcomingtrip/:id", deleteUpcomingTrip);

//errors

api.listen(port, () => {
  console.log(`Server is now running on port ${port}`);
});
