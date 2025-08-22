import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Skills = () => {
  return (
    <section id="skills" className="py-5 skills-section">
      <Container>
        <h2 className="fw-bold text- mb-6">My Skills</h2>
        <hr/>
        <Row>
          <Col md={6}>
            <h4 className="skill-heading">Frontend</h4>
            <p className="skill-items">
              HTML, CSS, JavaScript, React.js, Bootstrap, Material UI
            </p>

            <h4 className="skill-heading">Backend</h4>
            <p className="skill-items">Node.js, Express.js, MongoDB</p>
          </Col>

          <Col md={6}>
            <h4 className="skill-heading">Tools & Deployment</h4>
            <p className="skill-items">Git, GitHub, Vercel</p>

            <h4 className="skill-heading">Other</h4>
            <p className="skill-items">Responsive Design, Debugging, API Integration</p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
