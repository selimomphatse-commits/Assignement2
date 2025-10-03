import React from "react";
import { Button } from "react-bootstrap";

const Student = () => {
  return (
    <div className="card p-4 shadow">
      <h2>Student Dashboard</h2>
      <p>Access lecture reports and rate classes.</p>

      <div className="d-flex gap-3">
        <Button variant="primary">View Reports</Button>
        <Button variant="success">Rate Lecture</Button>
      </div>
    </div>
  );
};

export default Student;
