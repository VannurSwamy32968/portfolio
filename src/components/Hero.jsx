import React from "react";
import { Container, Button, Row, Col, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate()
  return (
    <section
      id="home"
      className="d-flex align-items-center bg-dark text-white"
      style={{ minHeight: "100vh" }}
    >
      <Container>
        <Row className="align-items-center text-center text-lg-start">
          
          {/* Profile Image */}
          <Col lg={3} className="mb-4 mb-lg-4 d-flex justify-content-center">
            <Image
              src="/WhatsApp Image 2025-08-22 at 12.14.47 PM.jpeg"  
              fluid
              className="shadow-lg profile-pic"
            />
          </Col>

          {/* Intro Text */}
          <Col lg={8}>
            <h1 className="display-6 fw-bold">
              Hi, I’m Chillabandla Vannurswamy 👋
            </h1>
            <p className="lead">
              Frontend React.js Developer | Backend Capable
            </p>
            <Button variant="primary" onClick={()=>navigate("/Projects")}>
              View My Work
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;
