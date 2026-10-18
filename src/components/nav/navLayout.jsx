import React from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./navbar.jsx";

export default function NavLayout({ links }) {
  return (
    <div>
      <NavBar />
      <main
        style={{ margin: "20px 0 auto", maxWidth: "1200px", padding: "0 20px" }}
      >
        <Outlet />
      </main>
    </div>
  );
}
