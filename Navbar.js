import React from "react";
import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";

const AppNavbar = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">LUCT Reports</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/student">Student</Nav.Link>
            <Nav.Link as={Link} to="/lecturer">Lecturer</Nav.Link>
            <Nav.Link as={Link} to="/prl">PRL</Nav.Link>
            <Nav.Link as={Link} to="/pl">PL</Nav.Link>
            <Nav.Link as={Link} to="/lecturer/report">Report Form</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
