// FooterSection.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <div
      style={{
        backgroundColor: "#b87843", // Warm brown background
        color: "#fff",
        padding: "20px 0",
      }}
    >
      <Container>
        <Row className="text-center">
          <Col>
            <p style={{ fontSize: "14px" }}>
              &copy; {new Date().getFullYear()} by Aandré Amelié. Made with{" "}
              <span style={{ color: "red" }}>❤️</span> from NetMaxims.
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Footer;
