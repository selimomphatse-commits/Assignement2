import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="row">
      <h2 className="mb-4">Welcome to LUCT Reporting System</h2>

      <div className="col-md-3 mb-3">
        <Card className="shadow">
          <Card.Body>
            <Card.Title>Student</Card.Title>
            <Card.Text>View reports and rate lectures.</Card.Text>
            <Button as={Link} to="/student" variant="primary">
              Go
            </Button>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-3 mb-3">
        <Card className="shadow">
          <Card.Body>
            <Card.Title>Lecturer</Card.Title>
            <Card.Text>Submit reports and monitor classes.</Card.Text>
            <Button as={Link} to="/lecturer" variant="primary">
              Go
            </Button>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-3 mb-3">
        <Card className="shadow">
          <Card.Body>
            <Card.Title>PRL</Card.Title>
            <Card.Text>Assess reports and provide feedback.</Card.Text>
            <Button as={Link} to="/prl" variant="primary">
              Go
            </Button>
          </Card.Body>
        </Card>
      </div>

      <div className="col-md-3 mb-3">
        <Card className="shadow">
          <Card.Body>
            <Card.Title>Program Leader</Card.Title>
            <Card.Text>Manage courses and monitor lecturers.</Card.Text>
            <Button as={Link} to="/pl" variant="primary">
              Go
            </Button>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
