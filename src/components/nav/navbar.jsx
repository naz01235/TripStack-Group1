import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./navBar.css";

export default function NavBar({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (onSearch) onSearch(value);
  };

  const tabs = [
    { name: "All Trips", path: "/all-trips" },
    { name: "Upcoming", path: "/upcoming" },
    { name: "Past", path: "/past" },
    { name: "New Trip", path: "/new-trip" },
  ];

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
            <NavLink
              key={tab.name}
              to={tab.path}
              className={({ isAcive }) => "tab-btn" + (isAcive ? "active" : "")} // going to change this! couldn't get it to work without a ternary - so isn't very readable atm
            >
              {tab.name}
            </NavLink>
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
        </div>
      </div>
    </nav>
  );
}

// this code hated me
