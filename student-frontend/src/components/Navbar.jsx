import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Records</h2>
      <div className="nav-links">
        <Link to="/">Home</Link> | {" "}
        <Link to="/about">About</Link> | {" "}
        <Link to="/add">Add Student</Link> | {" "}
        <Link to="/students">View all Students</Link>
      </div>
    </nav>
  );
}

export default Navbar;