import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./tripsLayout.css";

export default function TripsLayout() {
  const tripTabs = [
    { name: "All trips", path: "/trips" },
    { name: "Upcoming", path: "/trips/upcoming" },
    { name: "Past", path: "/trips/past" },
    { name: "New Trips", path: "/trips/newtrips" },
  ];

  return (
    <div className="trips-section">
      <div
        className="trips-nav-links"
        role="tablist"
        aria-label="trip filtering"
      >
        {tripTabs.map((subLink) => (
          <NavLink
            key={subLink.path}
            to={subLink.path}
            className={({ isActive }) =>
              isActive ? "sub-nav-item active" : "sub-nav-item"
            }
            end={subLink.path === "/trips"}
          >
            {subLink.name}
          </NavLink>
        ))}
      </div>

      <div className="trips-tab-viewport">
        <Outlet />
      </div>
    </div>
  );
}
