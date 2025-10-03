import React from "react";
import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";

const Lecturer = () => {
  return (
    <div className="card p-4 shadow">
      <h2>Lecturer Dashboard</h2>
      <p>Manage your classes, reports, and monitor students.</p>

      <div className="d-flex gap-3">
        <Button as={Link} to="/lecturer/report" variant="primary">
          Submit Report
        </Button>
        <Button variant="secondary">View Reports</Button>
        <Button variant="success">Monitor Attendance</Button>
      </div>
    </div>
  );
};

export default Lecturer;
