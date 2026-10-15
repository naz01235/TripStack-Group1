import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";
import NewPage from "./pages/NewPage.jsx";
import NavLayout from "./components/nav/navLayout.jsx";

export default function App() {
  const dashboardTabs = [
    { name: "All Trips", path: "/all-trips" },
    { name: "Upcoming", path: "/upcoming" },
    { name: "Past", path: "/past" },
    { name: "New Trip", path: "/new-trip" },
  ];

  return (
    <Routes>
      <Route element={<NavLayout links={dashboardTabs} />}>
        <Route path="/all-trips" element={<div>All Trips Page</div>} />
        <Route path="/upcoming" element={<div>Upcoming Trips Page</div>} />
        <Route path="/past" element={<div>Past Trips Page</div>} />
        <Route path="/new-trip" element={<div>New Trips Page</div>} />
      </Route>
      <Route path="/newpage/*" element={<NewPage />} />
    </Routes>
  );
}
//NewPage is a test page, it will deleted
