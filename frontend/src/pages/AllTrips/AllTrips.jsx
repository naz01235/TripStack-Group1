import { useState,useEffect } from "react";
import styles from "./AllTrips.module.css";
import Button from "../../components/button/Button.jsx";

export default function AllTrips() {

  const [allTrips, setAllTrips] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(()=> {
          const getAllTrip= async () => {
              try {
                  const response = await fetch("http://localhost:3000/alltrips");
                  const data = await response.json();
                  if (!response.ok) {
                      throw new Error (
                          data.message || "Fetching your trips failed"
                      )};
                  setAllTrips(data.allTrips) 
                  console.log(data.allTrips)
              } catch(error) {
                  console.error("Error fetching your trips:", error.message);
                  setError(error.message);
              }  finally {
                setLoading(false);
              }  
          };
          getAllTrip()
      },[]);

  //Delete trip 
      const handleDelete = async (tripId) => {
        const confirm = window.confirm (
          "Are you sure you want to delete tris trip?"
        );
        if (!confirm) return;
        try {
          setError("");
          const response = await fetch(`http://localhost:3000/deletetrip/${tripId}`,
          {method:"DELETE"}  
          );

          const data =await response.json();
          if(!response.ok) {
            throw new Error(data.message || "Failing to delete trip");
          }
          //Remove trip from list
          setAllTrips((prev) => prev.filter((trip)=> trip.trip_id !== tripId)
          );
        } catch(error) {
          console.error("Error deleting trip:", error.message);
          setError(error.message);
        }
      };

      
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>All Trips List</h2>
      </div>
      {/* if page is loading */}
      {loading && (
        <p>
          Loading trips...
        </p>
      )}

      {/* show error */}
      {!loading && error && (
        <div>
          <p>{error}</p>
        </div>
      )}
      {!loading&&!error&& (allTrips.length=== 0 ? "You don't have any trip!" :
        <ol className={styles.allList}>
          {allTrips.map((trip) => (
            <li className={styles.listItem} key={trip.trip_id}>
              <h3>{trip.destination_name}</h3>
              <p>Departure: {trip.start_date}</p>
              <p>Return: {trip.end_date}</p>
              <p>Description:{trip.description_text}</p>
              <Button type="button" onClick={()=>handleDelete(trip.trip_id)}>Delete trip</Button>
            </li>
          ))}
        </ol>
        )}
    </div>
  );
}