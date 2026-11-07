import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";
import NavLayout from "./components/nav/navLayout.jsx";
import Home from "./pages/homePage/home.jsx";
import AllTripsPage from "./pages/AllTrips/AllTripsPage.jsx";
import UpcomingPage from "./pages/upcoming/UpcomingPage.jsx";
import PastTrips from "./pages/PastPage/PastPage.jsx";
import NewTripPage from "./pages/newTrip/NewTripPage.jsx";
import TripBoardsPage from "./pages/tripBoards/tripBoardsPage.jsx";
import AddStackPage from "./pages/addStack/addStackPage.jsx";
import AddDiscovery from "./pages/addStack/addDiscoveryPage.jsx";
import { ErrorPage } from "./pages/placeHolder/PlaceHolder.jsx";
import LoginPage from "./pages/Login/LoginPage.jsx";
import SignUp from "./pages/SignUp/SignUp.jsx";
import AllTrips from "./pages/AllTrips/AllTrips.jsx";



export default function App() {
  return (
    <Routes>
      <Route element={<NavLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<LoginPage />} />
        <Route path="/SignUp" element={<SignUp />} />

        <Route path="/trips">
          <Route index element={<AllTripsPage />} />
          <Route path="/trips/trip/*" element={<ErrorPage />} />
          <Route path="/trips/upcoming" element={<UpcomingPage />} />
          <Route path="/trips/past" element={<PastTrips />} />
          <Route path="/trips/new" element={<NewTripPage />} />
          <Route path="/trips/alltrips" element={<AllTrips />} />
        </Route>

        <Route path="/boards">
          <Route index element={<TripBoardsPage />} />
          <Route path="/boards/trip/*" element={<ErrorPage />} />
          <Route path="/boards/addstack" element={<AddDiscovery />} />
        </Route>
      </Route>


      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}
