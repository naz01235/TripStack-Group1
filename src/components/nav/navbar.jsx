import React from "react";
import { NavLink } from "react-router-dom";
import { Search } from "lucide-react";
import "./navBar.css";

export default function NavBar({ links = [] }) {
  return (
    <nav className="navbar" role="navigation" aria-label="main navigation">
      <div className="nav-title">
        <h1>My Trips</h1>
        <p>Your world organised</p>
      </div>

      <div className="nav-links">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      <div className="search-box">
        <Search className="search-icon" size={20} aria-hidden="true" />
        <input
          type="text"
          placeholder="Search your adventures"
          aria-label="Search your adventures"
        />
      </div>
    </nav>
  );
}
// don't know the sensibility in using an emoji thingy for the maginifer glass in search bar, will research other ways to implement
// going to try lucide-react
