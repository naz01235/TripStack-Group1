import "./App.css";
import React, { useState } from "react";
import Button from "./components/button/button.jsx";
import Dashboard from "./pages/dashboard/dashboard.jsx";

import NavBar from "./components/nav/navbar.jsx";
import AllTripsPage from "./pages/AllTrips/AllTripsPage.jsx";
import UpcomingPage from "./pages/upcoming/UpcomingPage.jsx";
import PastPage from "./pages/PastPage/PastPage.jsx";
import NewTripPage from "./pages/newTrip/NewTripPage.jsx";

export default function App() {
  const handleSearch = (query) => console.log("Searching:", query);
  const handleButtonClick = (button) => console.log("Clicked button!", button);
  const [activeTab, setActiveTab] = useState("All Trips");

  // will change away from useState to Outlet later
  const tabViews = {
    "All Trips": <AllTripsPage />,
    Upcoming: <UpcomingPage />,
    Past: <PastPage />,
    "New Trip": <NewTripPage />,
  };

  return (
    <main>
      <div>
        <NavBar
          onSearch={handleSearch}
          onTabSwitch={(tab) => setActiveTab(tab)} // remove this later
        />
      </div>

      <div className="page-content-area" style={{ marginTop: "20px" }}>
        {tabViews[activeTab]}
      </div>

      <div style={{ marginTop: "20px" }}>
        <Button onClick={handleButtonClick}>Click me!</Button>
      </div>
    </main>
  );
}
