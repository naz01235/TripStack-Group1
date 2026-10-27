import { useState,useEffect } from "react";


export default function PastPage() {

  const [pastTrips, setPastTrips] = useState([]); 

  useEffect(()=> {
          const getPastTrip= async () => {
              try {
                  const response = await fetch("http://localhost:3000/pasttrip");
                  const data = await response.json();
                  if (!response.ok) {
                      throw new Error (
                          data.message || "Fetching past trips failed"
                      )};
                  setPastTrips(data.pastTrips)  // see line 97 in server.js 
                  console.log(data.pastTrips)
              } catch(error) {
                  console.error("Error fetching past trips:", error.message)
              }  
          };
          getPastTrip()
      },[]);

  return (
    <div>
      <h2>Past Trips List</h2>
      {pastTrips.length=== 0 ? "No past trips found" :
        <ol>
          {pastTrips.map((trip) => (
            <li key={trip.trip_id}>
              <h3>{trip.destination_name}</h3>
              <p>Departure: {trip.start_date}</p>
              <p>Return: {trip.end_date}</p>
              <p>Description: {trip.description_text}</p>
            </li>
          ))}
        </ol>
        }
    </div>
  );
}
