import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./navBar.css";
import { SearchBar } from "../searchBar/SearchBar";

export default function NavBar() {
  const tabs = [
    { name: "Dashboard", path: "/" },
    { name: "Trips", path: "/trips" },
    { name: "Boards", path: "/boards" },
    { name: "New Trip", path: "/newtrips" },
  ];

  return (
    <nav className="navbar" role="navigation" aria-label="main navigation">
      <div className="nav-title">
        <h1>My Trips</h1>
        <p>Your world organised</p>
      </div>

      <div className="nav-links">
        {tabs.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>
   <div className="nav-actions">
    <NavLink to="/Login" className="nav-item">
        Login
    </NavLink>
    <SearchBar />
</div>
    </nav>
  );
}
