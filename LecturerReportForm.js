import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

const LecturerReportForm = () => {
  const [formData, setFormData] = useState({
    faculty: "",
    className: "",
    week: "",
    date: "",
    courseName: "",
    courseCode: "",
    lecturerName: "",
    studentsPresent: "",
    totalStudents: "",
    venue: "",
    time: "",
    topic: "",
    outcomes: "",
    recommendations: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Report submitted successfully!");
    // Later: send to backend API
  };

  return (
    <div className="card p-4 shadow">
      <h3 className="mb-3">Lecturer Reporting Form</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Faculty Name</Form.Label>
          <Form.Control
            type="text"
            name="faculty"
            value={formData.faculty}
            onChange={handleChange}
            required
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Class Name</Form.Label>
          <Form.Control
            type="text"
            name="className"
            value={formData.className}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Week of Reporting</Form.Label>
          <Form.Control
            type="number"
            name="week"
            value={formData.week}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Date of Lecture</Form.Label>
          <Form.Control
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Course Name</Form.Label>
          <Form.Control
            type="text"
            name="courseName"
            value={formData.courseName}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Course Code</Form.Label>
          <Form.Control
            type="text"
            name="courseCode"
            value={formData.courseCode}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Lecturer Name</Form.Label>
          <Form.Control
            type="text"
            name="lecturerName"
            value={formData.lecturerName}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Number of Students Present</Form.Label>
          <Form.Control
            type="number"
            name="studentsPresent"
            value={formData.studentsPresent}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Total Registered Students</Form.Label>
          <Form.Control
            type="number"
            name="totalStudents"
            value={formData.totalStudents}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Venue</Form.Label>
          <Form.Control
            type="text"
            name="venue"
            value={formData.venue}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Lecture Time</Form.Label>
          <Form.Control
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Topic Taught</Form.Label>
          <Form.Control
            type="text"
            name="topic"
            value={formData.topic}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Learning Outcomes</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="outcomes"
            value={formData.outcomes}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Lecturer’s Recommendations</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="recommendations"
            value={formData.recommendations}
            onChange={handleChange}
          />
        </Form.Group>

        <Button type="submit" variant="primary">Submit Report</Button>
      </Form>
    </div>
  );
};

export default LecturerReportForm;
