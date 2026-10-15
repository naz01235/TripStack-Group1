import React from "react";

export default function Dashboard() {
  return (
    <header>
      <NavBar onSearch={handleSearch} />
    </header>
  );
}
