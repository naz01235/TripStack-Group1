import { useState, useEffect } from "react";
import styles from "./PastPage.module.css";
import { useNavigate } from "react-router-dom";
import FilterButton from "../../components/button/FilterButton";

export default function PastPage() {
  const navigate = useNavigate();

  const [pastTrips, setPastTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getPastTrip = async () => {
      try {
        const response = await fetch("http://localhost:3000/pasttrip");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(
            data.message || "Fetching past trips failed"
          )
        };
        setPastTrips(data.pastTrips)  // see line 97 in server.js 
        console.log(data.pastTrips)
      } catch (error) {
        console.error("Error fetching past trips:", error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    getPastTrip()
  }, []);

  // Delete trip 

  const handleDelete = async (tripId) => {
    const confirm = window.confirm(
      "Are you sure you want to delete tris trip?"
    );
    if (!confirm) return;
    try {
      setError("");
      const response = await fetch(`http://localhost:3000/pasttrip/${tripId}`,
        { method: "DELETE" }
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failing to delete trip");
      }
      //Remove trip from list
      setPastTrips((prev) => prev.filter((trip) => trip.trip_id !== tripId)
      );
    } catch (error) {
      console.error("Error deleting trip:", error.message);
      setError(error.message);
    }
  }


  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Past Trips List</h2>

        <div>
          <FilterButton onClick={() => navigate("/trips")}> All Trips</FilterButton>
          <FilterButton onClick={() => navigate("/trips/upcoming")}> Upcoming </FilterButton>
          <FilterButton active> Past </FilterButton>
        </div>
      </div>
      {/* if page is loading */}
      {loading && (
        <p>
          Loading past trips...
        </p>
      )}
      {/* showing error */}
      {!loading && error && (
        <div>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (pastTrips.length === 0 ? "No past trips found" :
        <ol className={styles.pastlist}>
          {pastTrips.map((trip) => (
            <li className={styles.listItem} key={trip.trip_id}>
              <h3>{trip.destination_name}</h3>
              <p>Departure: {trip.start_date}</p>
              <p>Return: {trip.end_date}</p>
              <p>Description: {trip.description_text}</p>
            </li>

          ))}
        </ol>
      )}
    </div>
  );
}
