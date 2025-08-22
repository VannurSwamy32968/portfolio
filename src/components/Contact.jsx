import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";

const Contact = () => {
  return (
    <section id="contact" className="py-5 bg-light" style={{marginTop:50}}>
      <Container>
        <h2 className="fw-bold text-center mb-4">Get In Touch</h2>
        <p className="text-center mb-5 fs-5">
          Have a question, want to collaborate, or just say hi?  
          I’d love to hear from you!
        </p>

        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body className="p-4">
                <Form>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter your name" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="Enter your email" />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      placeholder="Type your message..."
                    />
                  </Form.Group>

                  <div className="d-grid">
                    <Button variant="primary" size="lg">
                      Send Message
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Direct Contact Info */}
        <Row className="text-center mt-5">
          <Col>
            <p><strong>Email:</strong> vannurswamy32968@gmail.com</p>
             <p><strong>Contact Num:</strong> 7989589442</p>

            <p><strong>GitHub:</strong> <a href="https://github.com/VannurSwamy32968" target="_blank" rel="noreferrer">github.com/VannurSwamy32968</a></p>
            {/* <p><strong>Vercel:</strong> <a href="https://vercel.com/vannurswamy32968" target="_blank" rel="noreferrer">vercel.com/vannurswamy32968</a></p> */}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
