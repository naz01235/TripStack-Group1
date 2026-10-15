import React from "react";
import { Outlet } from "react-router-dom";
import NavBar from "./navbar.jsx";

export default function NavLayout({ links, children }) {
  return (
    <div>
      <NavBar links={links} />
      <main style={{ marginTop: "20px", margin: "0 auto", maxWidth: "1200px" }}>
        <Outlet />
      </main>
    </div>
  );
}
