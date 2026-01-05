import React from "react";
import NavBar from "./components/NavBar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import SeatLayout from "./pages/SeatLayout";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import MyBookiings from "./pages/MyBookiings";
import Favorites from "./pages/Favorites";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";

const App = () => {
  const isAdminRoute = useLocation().pathname.startsWith("/admin");
  console.log("CLERK KEY:", import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);

  return (
    <>
      <Toaster />
      {!isAdminRoute && <NavBar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/movies/:id/:date" element={<SeatLayout />} />
        <Route path="/my-bookings" element={<MyBookiings />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  );
};

export default App;
