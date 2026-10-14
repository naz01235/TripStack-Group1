import React, { useState } from "react";
import "./navBar.css";

export default function NavBar({ onSearch, onNewTrip, onTabSwitch }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All Trips");

  const tabs = ["All Trips", "Upcoming", "Past"];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (onSearch) onSearch(value);
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (onTabSwitch) onTabSwitch(tab);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="nav-left">
          <div className="nav-title">
            <h1 className="nav-main-title">My Trips</h1>
            <p className="nav-subtile">Your world organised</p>
          </div>
        </div>

        <div className="tabs-row">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab-btn ${activeTab === tab ? "active" : ""}`} // ternary will be changed later, wouldn't work with consts but I hate ternary's/not readable enough
              onClick={() => handleTabClick(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="nav-right">
          <div className="search-box">
            <input
              type="text"
              className="search-input"
              placeholder="Search your adventures..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <span className="search-icon" role="img" aria-label="search">
              🔍
            </span>
          </div>

          <button type="button" className="action-btn" onClick={onNewTrip}>
            New Trip
          </button>
        </div>
      </div>
    </nav>
  );
}

// this code hated me, had to put it in return which I didn't realise :'(
