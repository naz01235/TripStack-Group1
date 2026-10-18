import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";
import NavLayout from "./components/nav/navLayout.jsx";
import Home from "./pages/homePage/home.jsx";

export default function App() {
  const dashboardTabs = [
    { name: "Dashboard", path: "/" },
    { name: "Trips", path: "/trips" },
  ];

  return (
    <Routes>
      <Route element={<NavLayout links={dashboardTabs} />}>
        <Route path="/" element={<div>Home</div>} />
        <Route path="/trips" element={<div>Trips</div>} />
      </Route>
    </Routes>
  );
}
