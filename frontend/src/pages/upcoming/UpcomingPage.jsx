import { useState,useEffect } from "react";
import styles from "./UpcomingPage.module.css"
export default function UpcomingPage() {

  const [upTrips, setUpTrips] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(()=> {
          const getUpTrip= async () => {
              try {
                  const response = await fetch("http://localhost:3000/upcomingtrip");
                  const data = await response.json();
                  if (!response.ok) {
                      throw new Error (
                          data.message || "Fetching past trips failed"
                      )};
                  setUpTrips(data.upTrips)  // see line 96 in server.js 
                  console.log(data.upTrips)
              } catch(error) {
                  console.error("Error fetching past trips:", error.message);
                  setError(error.message);
              }  finally {
                setLoading(false);
              }  
          };
          getUpTrip()
      },[]);

  // Delete trip 
      const handleDelete = async (tripId) => {
        const confirm = window.confirm (
          "Are you sure you want to delete tris trip?"
        );
        if (!confirm) return;
        try {
          setError("");
          const response = await fetch(`http://localhost:3000/upcomingtrip/${tripId}`,
          {method:"DELETE"}  
          );

          const data =await response.json();
          if(!response.ok) {
            throw new Error(data.message || "Failing to delete trip");
          }
          //Remove trip from list
          setUpTrips((prev) => prev.filter((trip)=> trip.trip_id !== tripId)
          );
        } catch(error) {
          console.error("Error deleting trip:", error.message);
          setError(error.message);
        }
      };

      
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Upcoming Trips List</h2>
      </div>
      {/* if page is loading */}
      {loading && (
        <p>
          Loading upcoming trips...
        </p>
      )}

      {/* show error */}
      {!loading && error && (
        <div>
          <p>{error}</p>
        </div>
      )}
      {!loading&&!error&& (upTrips.length=== 0 ? "You don't have any upcoming trip. You need holiday!" :
        <ol className={styles.upcomingList}>
          {upTrips.map((trip) => (
            <li className={styles.listItem} key={trip.trip_id}>
              <h3>{trip.destination_name}</h3>
              <p>Departure: {trip.start_date}</p>
              <p>Return: {trip.end_date}</p>
              <p>Description:{trip.description_text}</p>
            </li>
          ))}
        </ol>
        )}
    </div>
  );
}