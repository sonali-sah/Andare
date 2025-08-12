// EmpowermentSection.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";

const EmpowermentSection = () => {
  return (
    <Container className="my-5">
      <Row className="align-items-center">
        {/* Image Section */}
        <Col md={6} className="text-center mb-4 mb-md-0">
          <div style={{ position: "relative", display: "inline-block" }}>
            {/* Shadow box behind image */}
            <div
              style={{
                position: "absolute",
                top: "10px",
                left: "10px",
                width: "100%",
                height: "100%",
                borderRadius: "15px",
                backgroundColor: "#93316f", // accent color
                zIndex: 0,
              }}
            ></div>

            {/* Actual Image */}
            <img
              src="/images/iii.jpeg" // Replace with your image
              alt="Empowering Lives"
              style={{
                width: "100%",
                maxWidth: "400px",
                borderRadius: "15px",
                position: "relative",
                zIndex: 1,
              }}
            />
          </div>
        </Col>

        {/* Text Section */}
        <Col md={6}>
          <h6 className="fw-semibold text-muted mb-2">Empowering Lives</h6>
          <h2 style={{ color: "#9b6227", fontWeight: "600" }}>
            Our Goal Is To Empowering Lives
          </h2>
          <p className="text-muted">
            For every sale made, we proudly contribute 10% of the proceeds to charitable organizations, reinforcing our commitment to making a positive impact in the community.
          </p>
          <ul className="list-unstyled">
            <li className="mb-2 d-flex">
              <span style={{ color: "#9b6227", marginRight: "10px" }}>✔</span>
              <span>Providing scholarships and resources for students.</span>
            </li>
            <li className="mb-2 d-flex">
              <span style={{ color: "#9b6227", marginRight: "10px" }}>✔</span>
              <span>Supplying necessary medical devices, wheelchairs, and other aids.</span>
            </li>
            <li className="mb-2 d-flex">
              <span style={{ color: "#9b6227", marginRight: "10px" }}>✔</span>
              <span>A place where they can thrive, connect, and receive the support they need.</span>
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
};

export default EmpowermentSection;
