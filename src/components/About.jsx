import React from "react";
import { Container } from "react-bootstrap";

const AboutMe = () => {
  return (
    <section className="py-5 bg-white" style={{marginTop:70}}>
      <Container>
        <h2 className="fw-bold text-center mb-4">More About Me</h2>
<p className="fs-5 text-center">
  I’m <strong>Chillabandla Vannurswamy</strong>, a passionate 
  <span style={{ color: "#ffcc00", fontWeight: "600" }}> React.js Frontend Developer </span>  
  with strong awareness of backend technologies like 
  <strong> Node.js, Express.js, and MongoDB</strong>.  
  <br/><br/>
  I love building <strong>modern, responsive, and user-friendly web applications</strong>, 
  solving real-world problems, and constantly exploring the latest in web technologies 🚀.  
  <br/><br/>
  I actively showcase my projects on  
  <a href="https://github.com/VannurSwamy32968?tab=repositories" target="_blank" rel="noreferrer" 
     style={{ color: "#61dafb", fontWeight: "600", textDecoration: "none" }}> GitHub </a>  
  and deploy them on  
  <a href="https://vercel.com/vannurswamys-projects" target="_blank" rel="noreferrer" 
     style={{ color: "#20c997", fontWeight: "600", textDecoration: "none" }}> Vercel</a>,  
  ensuring my work is accessible, scalable, and production-ready.
</p>

      </Container>
    </section>
  );
};

export default AboutMe;
