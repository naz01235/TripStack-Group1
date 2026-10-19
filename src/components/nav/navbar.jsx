import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Search } from "lucide-react";
import "./navBar.css";

export default function NavBar() {
  const location = useLocation();

  const dashboardTabs = [
    { name: "Dashboard", path: "/" },
    { name: "Trips", path: "/trips" },
    { name: "Boards", path: "/boards" },
  ];

  const tripTabs = [
    { name: "All trips", path: "/trips" },
    { name: "Upcoming", path: "/trips/upcoming" },
    { name: "Past", path: "/trips/past" },
    { name: "New Trips", path: "/trips/new" },
  ];

  const boardTabs = [
    { name: "Trip Boards", path: "/boards" },
    { name: "Add Flight", path: "/boards/addflight" },
    { name: "Add Stack", path: "/boards/addstack" },
  ];

  const isOnTrips = location.pathname.startsWith("/trips");
  const isOnBoards = location.pathname.startsWith("/boards");

  return (
    <nav className="navbar" role="navigation" aria-label="main navigation">
      <div className="nav-title">
        <h1>My Trips</h1>
        <p>Your world organised</p>
      </div>

      <div className="nav-links">
        {dashboardTabs.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive ||
              (link.path === "/trips" && isOnTrips) ||
              (link.path === "/boards" && isOnBoards)
                ? "nav-item active"
                : "nav-item"
            }
            end={link.path === "/"}
          >
            {link.name}
          </NavLink>
        ))}

        {isOnTrips && (
          <>
            <span className="nav-divider">|</span>
            {tripTabs.map((subLink) => (
              <NavLink
                key={subLink.path}
                to={subLink.path}
                className={({ isActive }) =>
                  isActive ? "nav-item active" : "nav-item"
                }
                end={subLink.path === "/trips"}
              >
                {subLink.name}
              </NavLink>
            ))}
          </>
        )}

        {isOnBoards && (
          <>
            <span className="nav-divider">|</span>
            {boardTabs.map((subLink) => (
              <NavLink
                key={subLink.path}
                to={subLink.path}
                className={({ isActive }) =>
                  isActive ? "nav-item active" : "nav-item"
                }
                end={subLink.path === "/boards"}
              >
                {subLink.name}
              </NavLink>
            ))}
          </>
        )}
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
