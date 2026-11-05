import React from "react";
import NavLayout from "../../components/nav/navLayout";
import { useNavigate, Routes, Route } from "react-router-dom";
import MapView from "../../components/map/MapView";
import "./home.css";

export default function Home() {
  const navigation = useNavigate();

  return (
    <div className="home-dashboard">
      <header className="hero-section">
        <h1>TripStack</h1>
        <p>Your all in one trip planner!</p>
      </header>

      <main className="main-content">
        <p>Main content placeholder</p>
      </main>

      <MapView />
    </div>
  );
}
