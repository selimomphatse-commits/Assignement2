import React from "react";
import { Button } from "react-bootstrap";

const PrincipalLecturer = () => {
  return (
    <div className="card p-4 shadow">
      <h2>Principal Lecturer Dashboard</h2>
      <p>Review reports, monitor courses, and provide feedback.</p>

      <div className="d-flex gap-3">
        <Button variant="primary">View Reports</Button>
        <Button variant="warning">Add Feedback</Button>
        <Button variant="success">Monitor Courses</Button>
      </div>
    </div>
  );
};

export default PrincipalLecturer;
