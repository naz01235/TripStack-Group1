import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { SearchBar } from "../searchBar/SearchBar";
import "./navBar.css";

export default function NavBar() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState(localStorage.getItem("userName"));

  useEffect(() => {
    const handleStorageChange = () => {
      setUserName(localStorage.getItem("userName"));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    setUserName(null);
    navigate("/Login");
  };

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

      <div
        className="nav-actions"
        style={{ display: "flex", alignItems: "center", gap: "15px" }}
      >
        {userName ? (
          <div
            className="user-profile-nav-badge"
            style={{ display: "flex", alignItems: "center", gap: "15px" }}
          >
            <span
              style={{
                fontWeight: "var(--weight-semibold)",
                color: "var(--color-text-primary)",
                fontSize: "var(--font-body)",
              }}
            >
              Hi, {userName}!
            </span>
            <button
              onClick={handleLogout}
              className="btn btn-primary"
              style={{
                font: "inherit",
                height: "auto",
                textDecoration: "none",
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <NavLink
            to="/Login"
            className="btn btn-primary"
            style={{ textDecoration: "none" }}
          >
            Login
          </NavLink>
        )}
        <SearchBar />
      </div>
    </nav>
  );
}
