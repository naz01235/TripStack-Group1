import { useState, useEffect } from "react";
import { formatDateToUK } from "../../utils/dateFormatter";
import styles from "./UpcomingPage.module.css";

export default function UpcomingPage() {
  const [upTrips, setUpTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUpTrip = async () => {
      try {
        const response = await fetch("http://localhost:3000/upcomingtrip");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Fetching past trips failed");
        }
        setUpTrips(data.upTrips); // see line 96 in server.js
        console.log(data.upTrips);
      } catch (error) {
        console.error("Error fetching past trips:", error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    getUpTrip();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Upcoming Trips List</h2>
      </div>
      {/* if page is loading */}
      {loading && <p>Loading upcoming trips...</p>}
      {/* showing error */}
      {!loading && error && (
        <div>
          <p>{error}</p>
        </div>
      )}
      {!loading &&
        !error &&
        (upTrips.length === 0 ? (
          "You don't have any upcoming trip. You need holiday!"
        ) : (
          <ol className={styles.upcomingList}>
            {upTrips.map((trip) => (
              <li className={styles.listItem} key={trip.trip_id}>
                <h3>{trip.destination_name}</h3>
                <p>Departure: {formatDateToUK(trip.start_date)}</p>
                <p>Return: {formatDateToUK(trip.end_date)}</p>
                <p>Description:{trip.description_text}</p>
              </li>
            ))}
          </ol>
        ))}
    </div>
  );
}
