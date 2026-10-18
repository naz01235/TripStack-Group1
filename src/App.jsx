import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";
import NavLayout from "./components/nav/navLayout.jsx";
import Home from "./pages/homePage/home.jsx";
import TripsLayout from "./pages/AllTrips/tripsLayout.jsx";
import AllTripsPage from "./pages/AllTrips/AllTripsPage.jsx";
import UpcomingPage from "./pages/upcoming/UpcomingPage.jsx";
import PastTrips from "./pages/PastPage/PastPage.jsx";
import NewTrip from "./pages/newTrip/NewTripPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<NavLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/trips" element={<TripsLayout />}>
          <Route index element={<AllTripsPage />} />

          <Route path="upcoming" element={<UpcomingPage />} />
          <Route path="past" element={<PastTrips />} />
          <Route path="new" element={<NewTrip />} />
        </Route>
      </Route>
    </Routes>
  );
}
