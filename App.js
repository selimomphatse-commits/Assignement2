import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LecturerReportForm from "./components/LecturerReportForm";
import Student from "./pages/Student";
import Lecturer from "./pages/Lecturer";
import PrincipalLecturer from "./pages/PrincipalLecturer";
import ProgramLeader from "./pages/ProgramLeader";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/lecturer/report" element={<LecturerReportForm />} />
          <Route path="/student" element={<Student />} />
          <Route path="/lecturer" element={<Lecturer />} />
          <Route path="/prl" element={<PrincipalLecturer />} />
          <Route path="/pl" element={<ProgramLeader />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
