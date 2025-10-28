import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import "./App.css";
import AddStudentPage from "./pages/AddStudentPage";
import StudentList from "./pages/StudentList";

function App() {
   return (
      <Router>
         <Navbar />
         <div className="container mt-3">
            <Routes>
               <Route path="/" element={<Home />} />
               <Route path="/about" element={<About />} />
               <Route path="/add" element={<AddStudentPage />} />
               <Route path="/students" element={<StudentList />} />
               <Route path="/edit-student/:id" element={<AddStudentPage />} />
               <Route path="*" element={<h2>404 – Route not found</h2>} />
            </Routes>
         </div>
      </Router>
   );
}

export default App;