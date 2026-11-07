import React from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar.jsx";
import Footer from "../footer/Footer.jsx";

export default function NavLayout() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <NavBar />
      <main style={{ margin: "20px 0 auto", maxWidth: "1200px", padding: "0 20px", width: "100%", boxSizing: "border-box", flex: 1 }}>
    <Outlet />
</main>

<Footer />
    </div>
  );
}
