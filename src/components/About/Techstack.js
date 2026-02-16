import React from "react";
import { Col, Row } from "react-bootstrap";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      
      {/* --- .NET Core Ecosystem --- */}
      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">.NET Core</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">C#</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">ASP.NET MVC</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">Web API</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">Entity Framework</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">ADO.NET</div>
      </Col>

      {/* --- Database --- */}
      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">SQL Server</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">MongoDB</div>
      </Col>

      {/* --- Frontend Basics --- */}
      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">HTML5</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">CSS3</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">JavaScript</div>
      </Col>

      {/* --- Tools & Others --- */}
      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">Git</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">Docker</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">Python</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <div className="tech-icons-text">Java</div>
      </Col>

    </Row>
  );
}

export default Techstack;