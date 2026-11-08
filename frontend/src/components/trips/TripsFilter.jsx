// import { useNavigate } from "react-router-dom";
import { useState } from "react";
import FilterButton from "../button/FilterButton.jsx";

import AllTrips from "./AllTrips.jsx";
import UpcomingTrips from "../../pages/upcoming/UpcomingPage.jsx";
import PastTrips from "../../pages/PastPage/PastPage.jsx";
import { Filter } from "lucide-react";

export default function TripsFilter() {
  // const navigate = useNavigate();
  const [activePage, setActivePage] = useState("upcoming"); //upcoming initial display
  return (
    <div style={{ padding: "24px" }}>
      <h2>My Trips</h2>

      <div className="filterPillsGroup">
        <FilterButton active={activePage === "alltrips"} onClick={() => setActivePage("alltrips")}> All Trips </FilterButton>
        <FilterButton active={activePage === "upcoming"} onClick={() => setActivePage("upcoming")}> Upcoming </FilterButton>
        <FilterButton active={activePage === "past"} onClick={() => setActivePage("past")}> Past </FilterButton>
      </div>

      <div>
        {activePage === "alltrips" && <AllTrips />}
        {activePage === "upcoming" && <UpcomingTrips />}
        {activePage === "past" && <PastTrips />}

      </div>
      {/* displays whichever is active*/}
      <div></div>
    </div>
  );
}
