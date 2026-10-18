import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Search } from "lucide-react";
import "./navBar.css";

export default function NavBar() {
  const location = useLocation();

  const dashboardTabs = [
    {
      name: "Dashboard",
      path: "/",
      name: "Trips",
      path: "/trips",
    },
  ];

  const tripTabs = [
    {
      name: "All trips",
      path: "/trips",
      name: "Upcoming",
      path: "/trips/upcoming",
      name: "Past",
      path: "/trips/past",
      name: "New Trips",
      path: "/trips/newtrips",
    },
  ];

  const showTripTabs = location.pathname.startsWith("/trips");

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
// going to try lucide-react
