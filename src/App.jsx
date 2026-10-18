import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";
import NavLayout from "./components/nav/navLayout.jsx";
import Home from "./pages/homePage/home.jsx";
import AllTripsPage from "./pages/AllTrips/AllTripsPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<NavLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/trips" element={<AllTripsPage />} />
        <Route path="/trips/upcoming" element={<div>Upcoming Trips</div>} />
        <Route path="/trips/past" element={<div>Past Trips</div>} />
      </Route>
    </Routes>
  );
}
