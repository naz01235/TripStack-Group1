import React from "react";
import { NavLink } from "react-router-dom";
import "./navBar.css";

export default function NavBar({ links = [] }) {
  return (
    <nav className="navbar">
      <div className="nav-title">
        <h1>My Trips</h1>
        <p>Your world organised</p>
      </div>

      <div className="nav-links">
        {links.map((link) => (
          <NavLink key={link.path} to={link.path} className="nav-item">
            {link.name}
          </NavLink>
        ))}
      </div>

      <div className="search-box">
        <input type="text" placeholder="Search your adventures" />
        <span>🔍</span>
      </div>
    </nav>
  );
}
// don't know the sensibility in using an emoji thingy for the maginifer glass in search bar, will research other ways to implement
