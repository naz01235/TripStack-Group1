import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FilterButton from "../../components/button/FilterButton";

export default function UpcomingPage() {

  const navigate = useNavigate();

  const [upTrips, setUpTrips] = useState([]);

  useEffect(() => {
    const getUpTrip = async () => {
      try {
        const response = await fetch("http://localhost:3000/upcomingtrip");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(
            data.message || "Fetching past trips failed"
          )
        };
        setUpTrips(data.upTrips)  // see line 96 in server.js 
        console.log(data.upTrips)
      } catch (error) {
        console.error("Error fetching past trips:", error.message)
      }
    };
    getUpTrip()
  }, []);

  // Delete trip 
  const handleDelete = async (tripId) => {
    const confirm = window.confirm(
      "Are you sure you want to delete tris trip?"
    );
    if (!confirm) return;
    try {
      const response = await fetch(`http://localhost:3000/upcomingtrip/${tripId}`,
        { method: "DELETE" }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failing to delete trip");
      }
      //Remove trip from list
      setUpTrips((prev) => prev.filter((trip) => trip.trip_id !== tripId)
      );
    } catch (error) {
      console.error("Error deleting trip:", error.message);
    }
  };


  return (
    <div>
      <h2>Upcoming Trips List</h2>
      <div>
        <FilterButton onClick={() => navigate("/trips")}> All trips </FilterButton>
        <FilterButton active> Upcoming </FilterButton>
        <FilterButton onClick={() => navigate("/trips/past")}> Past </FilterButton>
      </div>
      {upTrips.length === 0 ? "You don't have any upcoming trip. You need holiday!" :
        <ol>
          {upTrips.map((trip) => (
            <li className={styles.listItem} key={trip.trip_id}>
              <h3>{trip.destination_name}</h3>
              <p>Departure: {trip.start_date}</p>
              <p>Return: {trip.end_date}</p>
              <p>Description:{trip.description_text}</p>
            </li>
          ))}
        </ol>
      }
    </div>
  );
}