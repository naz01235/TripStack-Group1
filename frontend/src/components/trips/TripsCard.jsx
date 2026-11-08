import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../button/Button.jsx";
import { formatDateToUK } from "../../utils/dateFormatter.js";

import DiscoveryCard from "../cards/discoveryCard/DiscoveryCard.jsx";
import FilterButton from "../button/FilterButton.jsx";
import AddFlightModal from "../addFlight/addFlightModal.jsx";
import UpcomingTrips from "../../pages/upcoming/UpcomingPage.jsx";
import PastTrips from "../../pages/PastPage/PastPage.jsx";

export default function AllTripsCard() {
  const [allTrips, setAllTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  useEffect(() => {
    const getAllTrip = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/trips");
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Fetching your trips failed");
        }
        setAllTrips(data.allTrips);
      } catch (error) {
        console.error("Error fetching your trips:", error.message);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    getAllTrip();
  }, []);

  //Delete trip
  const handleDelete = async (tripId) => {
    const confirm = window.confirm(
      "Are you sure you want to delete tris trip?",
    );
    if (!confirm) return;
    try {
      setError("");
      const response = await fetch(
        `http://localhost:3000/deletetrip/${tripId}`,
        { method: "DELETE" },
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failing to delete trip");
      }
      //Remove trip from list
      setAllTrips((prev) => prev.filter((trip) => trip.trip_id !== tripId));
    } catch (error) {
      console.error("Error deleting trip:", error.message);
      setError(error.message);
    }
  };

  return (
    <div className="board-toolbar">
      <div className="board-toolbar"></div>
      {/* if page is loading */}
      {loading && <p>Loading trips...</p>}

      {/* show error */}
      {!loading && error && (
        <div>
          <p>{error}</p>
        </div>
      )}
      {!loading &&
        !error &&
        (allTrips.length === 0 ? (
          "You don't have any trip!"
        ) : (
          <ol className="a-list">
            {allTrips.map((trip) => {
              return (
                <div className="discovery-card">
                  <Link to={`/boards/${trip.trip_id}`}>
                    <li key={trip.trip_id} className="discovery-card-content">
                      <h3>{trip.destination_name}</h3>

                      <p>Departure: {formatDateToUK(trip.start_date)}</p>
                      <p>Return: {formatDateToUK(trip.end_date)}</p>
                      <p>Description:{trip.description_text}</p>
                      <Button
                        type="button"
                        className="btn"
                        onClick={() => handleDelete(trip.trip_id)}
                      >
                        Delete trip
                      </Button>
                    </li>
                  </Link>
                </div>
              );
            })}
          </ol>
        ))}
    </div>
  );
}
