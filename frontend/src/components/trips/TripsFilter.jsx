// import { useNavigate } from "react-router-dom";
import { useState } from "react";
import FilterButton from "../button/FilterButton.jsx";

import AllTrips from "./AllTrips.jsx";
import UpcomingTrips from "../../pages/upcoming/UpcomingPage.jsx";
import PastTrips from "../../pages/PastPage/PastPage.jsx";

export default function TripsFilter() {
  // const navigate = useNavigate();
  const [activePage, setActivePage] = useState("upcoming"); //upcoming initial display
  return (
    <div style={{ padding: "24px" }}>
      <h2>My Trips</h2>

      <div>
        <FilterButton onClick={() => setActivePage("alltrips")}>
          All Trips
        </FilterButton>

        <FilterButton onClick={() => setActivePage("upcoming")}>
          Upcoming
        </FilterButton>

        <FilterButton onClick={() => setActivePage("past")}>Past</FilterButton>
      </div>
      {/* displays whichever is active*/}
      <div>
        {activePage === "upcoming" && <UpcomingTrips />}
        {activePage === "alltrips" && <AllTrips />}
        {activePage === "past" && <PastTrips />}
      </div>
    </div>
  );
}
