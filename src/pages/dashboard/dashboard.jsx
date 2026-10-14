import React, { useState } from "react";
import NavBar from "../../components/nav/navbar.jsx";

export default function Dashboard() {
  const handleSearch = (query) => console.log("Searching for:", query);
  const handleNewTrip = () => console.log("Create New Trip clicked!");
  const handleTabSwitch = (tab) => console.log("Switched to tab:", tab);

  return (
    <div className="dashboard-container">
      <NavBar
        onSearch={handleSearch}
        onNewTrip={handleNewTrip}
        onTabSwitch={handleTabSwitch}
      />
    </div>
  );
}
