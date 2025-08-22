import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const PortfolioNavbar = () => {
  const navigate = useNavigate();

  return (
    <Navbar variant="dark" expand="lg" fixed="top" className="nav">
      <Container>
        <Navbar.Brand onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          My Portfolio
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link onClick={() => navigate("/AboutMe")}>About</Nav.Link>
            <Nav.Link onClick={() => navigate("/Skills")}>Skills</Nav.Link>
            <Nav.Link onClick={() => navigate("/Projects")}>Projects</Nav.Link>
            <Nav.Link onClick={() => navigate("/Contact")}>Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default PortfolioNavbar;
