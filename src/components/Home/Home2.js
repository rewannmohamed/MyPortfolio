import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
         <p className="home-about-body">
  I’m a Full-Stack .NET Developer specializing in building scalable web
  applications. I focus on delivering
  <i>
    <b className="purple">
      {" "}
      high-quality, reliable solutions within the agreed timeline.{" "}
    </b>
  </i>
  <br />
  <br />
  I have strong proficiency in
  <i>
    <b className="purple"> C#, OOP, and Advanced C# </b>
  </i>
  combined with powerful database management using
  <b className="purple"> SQL Server. </b>
  <br />
  <br />
  My key areas of expertise include developing structured systems using
  <i>
    <b className="purple"> EF Core, ADO.NET, and Web APIs </b>
  </i>
  to turn business ideas into efficient digital products.
  <br />
  <br />
  Whenever possible, I love building integrated solutions using the
  <b className="purple"> MVC </b> architecture and modern frontend
  technologies like
  <i>
    <b className="purple"> HTML, CSS, and JavaScript</b>.
  </i>
</p>
          </Col>
          {/* <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col> */}
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
