import React from "react";
import { Routes, Route } from "react-router-dom";
import AboutPage from "../Pages/Aboutpage";
import ContactPage from "../Pages/ContactPage";
import Home from "../Components/Home";
import Login from "../Components/Login";
import Signup from "../Components/SignUp";

function RouteSetup({ darkMode, setDarkMode }) {
  return (
    <Routes>
      {/* Home me dark mode toggle pass kar rahe hain */}
      <Route
        path="/"
        element={<Home darkMode={darkMode} setDarkMode={setDarkMode} />}
      />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}

export default RouteSetup;
