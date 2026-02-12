import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="app">

        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "link active" : "link")}>
            Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => (isActive ? "link active" : "link")}>
            About
          </NavLink>

          <NavLink to="/contact" className={({ isActive }) => (isActive ? "link active" : "link")}>
            Contact
          </NavLink>
        </nav>

        <div className="box">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
