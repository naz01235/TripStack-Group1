import { useState, useEffect } from "react";
import styles from "./PastPage.module.css";
import { formatDateToUK } from "../../utils/dateFormatter";

export default function PastPage() {
  // const navigate = useNavigate();

  const [pastTrips, setPastTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getPastTrip = async () => {
      try {
        const response = await fetch("http://localhost:3000/pasttrip");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Fetching past trips failed");
        }
        setPastTrips(data.pastTrips);
      } catch (error) {
        console.error("Error fetching past trips:", error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    getPastTrip();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Past Trips List</h2>
      </div>
      {/* if page is loading */}
      {loading && <p>Loading past trips...</p>}
      {/* showing error */}
      {!loading && error && (
        <div>
          <p>{error}</p>
        </div>
      )}

      {!loading &&
        !error &&
        (pastTrips.length === 0 ? (
          "No past trips found"
        ) : (
          <div className="discovery-cards">
            {pastTrips.map((trip) => (
              <div className="discovery-card" key={trip.trip_id}>
                <div className="discovery-card-content">
                  <h3>{trip.destination_name}</h3>
                  <p>Departure: {formatDateToUK(trip.start_date)}</p>
                  <p>Return: {formatDateToUK(trip.end_date)}</p>
                  <p>Description: {trip.description_text}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
    </div>
  );
}
