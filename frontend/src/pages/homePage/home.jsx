import React from "react";
import NavLayout from "../../components/nav/navLayout";
import { useNavigate, Routes, Route } from "react-router-dom";
import MapView from "../../components/map/MapView";

export default function Home() {
  const navigation = useNavigate();

  return (
    <div className="main-container">
      <div className="home-dashboard">
        <header
          className="hero-section"
          style={{ marginBottom: "var(--space-xs)" }}
        >
          <h2
            style={{
              fontSize: "var(--font-heading)",
              color: "var(--color-text-primary)",
            }}
          >
            Your all in one trip planner
          </h2>
        </header>

        <main
          className="main-content"
          style={{ marginBottom: "var(--space-md)" }}
        >
          <p style={{ color: "var(--color-text-secondary)", margin: 0 }}>
            Welcome!
          </p>
        </main>
        <section className="map-wrapper">
          <MapView tripId={1} />
        </section>
      </div>
    </div>
  );
}
