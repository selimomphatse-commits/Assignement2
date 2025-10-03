import React from "react";
import { Button } from "react-bootstrap";

const ProgramLeader = () => {
  return (
    <div className="card p-4 shadow">
      <h2>Program Leader Dashboard</h2>
      <p>Assign lecturers, manage courses, and monitor activities.</p>

      <div className="d-flex gap-3">
        <Button variant="primary">Add Course</Button>
        <Button variant="secondary">Assign Lecturer</Button>
        <Button variant="success">View Reports</Button>
      </div>
    </div>
  );
};

export default ProgramLeader;
