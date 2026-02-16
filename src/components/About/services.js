import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaCode, FaDatabase } from "react-icons/fa"; // استيراد الأيقونات المناسبة

function Services() {
  return (
    <Container fluid className="service-section">
      <Container>
        <h1 className="service-title">
          My <span className="purple">Services</span>
        </h1>
        <p className="service-subtitle">What I Offer</p>

        <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
          {/* البطاقة الأولى: تطوير المواقع */}
          <Col md={5} className="service-card-col">
            <div className="service-card">
              <div className="service-icon">
                <FaCode /> {/* أيقونة الكود */}
              </div>
              <div className="service-content">
                <h3 className="service-heading">Web Development</h3>
                <p className="service-description">
                  Building high-quality, responsive websites and web applications using modern technologies like React and .NET Core.
                </p>
              </div>
            </div>
          </Col>

          {/* البطاقة الثانية: قواعد البيانات */}
          <Col md={5} className="service-card-col">
            <div className="service-card">
              <div className="service-icon">
                <FaDatabase /> {/* أيقونة قاعدة البيانات */}
              </div>
              <div className="service-content">
                <h3 className="service-heading">Database Management</h3>
                <p className="service-description">
                  Designing and managing efficient databases using SQL Server to ensure data integrity and performance.
                </p>
              </div>
            </div>
          </Col>

          {/* يمكنك إضافة المزيد من البطاقات هنا */}
        </Row>
      </Container>
    </Container>
  );
}

export default Services;