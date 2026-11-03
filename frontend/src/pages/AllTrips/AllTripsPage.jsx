import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import FilterButton from "../../components/button/FilterButton.jsx";
import MapView from "../../components/map/MapView.jsx";
import PastTrips from "../../components/trips/pastTrips.jsx";
import UpcomingTrips from "../../components/trips/upComingTrips.jsx";
import "./AllTripsPage.css";

export default function AllTripsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [pastTrips, setPastTrips] = useState([]);
  const [upcomingTrips, setUpcomingTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  const currentFilter = searchParams.get("filter") || "all";

  useEffect(() => {
    const getAllData = async () => {
      try {
        const pastResponse = await fetch("http://localhost:3000/pasttrip");
        const pastData = await pastResponse.json();
        if (!pastResponse.ok) {
          throw new Error(pastData.message || "Fetching past trips failed");
        }

        const upResponse = await fetch("http://localhost:3000/upcomingtrip");
        const upData = await upResponse.json();

        if (upResponse.ok) {
          setUpcomingTrips(upData.upTrips);
        }
      } catch (error) {
        console.error("Error fetching past trips:", error.message);
      } finally {
        setLoading(false);
      }
    };
    getAllData();
  }, []);

  const handleDeletePastTrip = async (tripId) => {
    const confirm = window.confirm(
      "Are you sure you want to delete tris trip?",
    );
    if (!confirm) return;
    try {
      const response = await fetch(`http://localhost:3000/pasttrip/${tripId}`, {
        method: "DELETE",
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failing to delete trip");
      }
      //Remove trip from list
      setPastTrips((prev) => prev.filter((trip) => trip.trip_id !== tripId));
    } catch (error) {
      console.error("Error deleting trip:", error.message);
    }
  };

  // Delete trip
  const handleDeleteUpcomingTrip = async (tripId) => {
    const confirm = window.confirm(
      "Are you sure you want to delete tris trip?",
    );
    if (!confirm) return;
    try {
      const response = await fetch(
        `http://localhost:3000/upcomingtrip/${tripId}`,
        { method: "DELETE" },
      );

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failing to delete trip");
      }
      //Remove trip from list
      setUpcomingTrips((prev) =>
        prev.filter((trip) => trip.trip_id !== tripId),
      );
    } catch (error) {
      console.error("Error deleting trip:", error.message);
    }
  };

  if (loading)
    return (
      <div className="text-placeholder" style={{ padding: "24px" }}>
        Loading trips...
      </div>
    );

  return (
    <div style={{ padding: "24px" }}>
      <h2>My Trips</h2>

      <div className="filter-button-container">
        {currentFilter !== "all" && (
          <FilterButton
            className="filter-btn-animate"
            onClick={() => setSearchParams({ filter: "all" })}
          >
            All Trips
          </FilterButton>
        )}

        {currentFilter !== "upcoming" && (
          <FilterButton
            className="filter-btn-animate"
            onClick={() => setSearchParams({ filter: "upcoming" })}
          >
            Upcoming
          </FilterButton>
        )}

        {currentFilter !== "past" && (
          <FilterButton
            className="filter-btn-animate"
            onClick={() => setSearchParams({ filter: "past" })}
          >
            Past
          </FilterButton>
        )}
      </div>

      <MapView filter={currentFilter} />
    </div>
  );
}
