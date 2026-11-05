// import { useNavigate } from "react-router-dom";
import {useState} from "react";
import FilterButton from "../../components/button/FilterButton.jsx";

import AllTrips from "./AllTrips.jsx";
import UpcomingTrips from "../upcoming/UpcomingPage.jsx";
import PastTrips from "../PastPage/PastPage.jsx";


export default function AllTripsPage() {
  // const navigate = useNavigate();
const [activePage,setActivePage] = useState("upcoming");   //upcoming initial display
  return (
    <div style={{ padding: "24px" }}>
      <h2>My Trips</h2>

      <div>
        <FilterButton onClick={()=> setActivePage("alltrips")}>
          All Trips
        </FilterButton>

        <FilterButton onClick={() => setActivePage("upcoming")}>
          Upcoming
        </FilterButton>

        <FilterButton onClick={() => setActivePage("past")}>
          Past
        </FilterButton>
      </div>
      {/* dispalys whichever is active*/}
      <div>   
        {activePage === "upcoming"&&<UpcomingTrips/>}
        {activePage === "alltrips"&&<AllTrips/>}
        {activePage === "past"&&<PastTrips/>}
      </div>

    </div>
  );
}