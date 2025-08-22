import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const Projects = () => {
 const projectData = [
   
  {
    title: "Food Court App",
    description:
      "A React.js application to explore and search food items with images. Integrated with APIs for dynamic data, featuring a clean and responsive UI.",
    github: "https://github.com/VannurSwamy32968/Food_Court_app.git",
    demo: "https://food-court-app-delta.vercel.app",
  },
  {
    title: "E-Commerce App",
    description:
      "A modern e-commerce web app built using React.js. Includes add-to-cart functionality, dynamic product listing, and responsive design for seamless shopping.",
    github: "https://github.com/VannurSwamy32968/E-Commerce.git",
    demo: "https://e-commerce-sepia-eta-56.vercel.app/",
  },
 {
  title: "Calculator App",
  description:
    "A simple and responsive calculator application built using React.js. Designed with a clean UI to perform basic arithmetic operations. Deployed on Vercel.",
  github: "https://github.com/VannurSwamy32968/Calculator.git",
  demo: "https://calculator-tau-wheat-78.vercel.app",
},
//  {
//     title: "Portfolio Website",
//     description:
//       "My personal portfolio built with React.js and Bootstrap, showcasing skills, projects, and contact information. Deployed on Vercel with a responsive layout.",
//     // github: "",
//     // demo: "This is demo of my project", // replace with your actual link
//   },
 {
  title: "UserInterface Shopping",
  description:
    "A simple and responsive Ui of Ecommerce shopping application built using React.js.  Deployed on Vercel.",
  github: "https://github.com/VannurSwamy32968/TimePass-Activity.git",
  demo: "https://uiactivity.vercel.app/",
},


  
];


  return (
    <section id="projects" className="py-5 projects-section" style={{marginTop:60}}>
      <Container>
        <h2 className="fw-bold text-center mb-5">My Projects</h2>
        <Row>
          {projectData.map((project, index) => (
            <Col md={4} key={index} className="mb-4">
              <Card className="project-card h-100 shadow-lg">
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  <div className="d-flex justify-content-between">
                    <Button
                      variant="primary"
                      href={project.github}
                      target="_blank"
                    >
                      GitHub
                    </Button>
                    <Button
                      variant="primary"
                      href={project.demo}
                      target="_blank"
                    >
                      Live Demo
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;
