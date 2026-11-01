import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar.jsx';

export default function NavLayout() {
  return (
    <div>
      <NavBar />
      <main className="main-container">
        <Outlet />
      </main>
    </div>
  );
}
