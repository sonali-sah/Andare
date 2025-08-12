// FooterSection.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const FooterSection = () => {
  return (
    <div
      style={{
        backgroundColor: "#2d3c55", // Dark blue background
        color: "#fff",
        padding: "40px 0",
      }}
    >
      <Container>
        {/* Footer Sections in One Row */}
        <Row className="text-left">
          {/* About Section */}
          <Col lg={3} md={6} sm={12} className="mb-4">
            <h5 style={{ color: "#9b6227", fontWeight: "600" }}>About</h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li>About Us</li>
              <li>FAQs</li>
              <li>Shipping & Refunds</li>
              <li>Policies</li>
              <li>Terms</li>
            </ul>
          </Col>

          {/* Shop Section */}
          <Col lg={3} md={6} sm={12} className="mb-4">
            <h5 style={{ color: "#9b6227", fontWeight: "600" }}>Shop</h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li>Anti-Ageing Spray</li>
              <li>Daily Brightness Spray</li>
              <li>Pure Natural Spray</li>
            </ul>
          </Col>

          {/* Quick Links Section */}
          <Col lg={3} md={6} sm={12} className="mb-4">
            <h5 style={{ color: "#9b6227", fontWeight: "600" }}>Quick Links</h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li>My Account</li>
              <li>About Us</li>
              <li>Contact Us</li>
            </ul>
          </Col>

          {/* Subscription & Social Media Section */}
          <Col lg={3} md={6} sm={12} className="mb-4">
            {/* Let's Keep In Touch Section */}
            <h5 style={{ color: "#9b6227", fontWeight: "600" }}>Let’s Keep In Touch.</h5>
            <p style={{ color: "#ddd" }}>Sign up to receive latest offers & deals.</p>
            <Form inline>
              <Form.Control
                type="email"
                placeholder="Enter your Email Address"
                style={{
                  borderRadius: "20px 0 0 20px",
                  padding: "10px 15px",
                  width: "70%",
                }}
              />
              <Button
                variant="warning"
                style={{
                  borderRadius: "0 20px 20px 0",
                  padding: "10px 25px",
                  color: "#fff",
                  fontWeight: "600",
                }}
              >
                Subscribe
              </Button>
            </Form>

            {/* Social Media Links */}
            <div className="mt-3">
              <a
                href="https://facebook.com"
                style={{ color: "#fff", margin: "0 10px" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="https://twitter.com"
                style={{ color: "#fff", margin: "0 10px" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaTwitter size={24} />
              </a>
              <a
                href="https://instagram.com"
                style={{ color: "#fff", margin: "0 10px" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="https://linkedin.com"
                style={{ color: "#fff", margin: "0 10px" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </Col>
        </Row>

        {/* Copyright Section */}
      </Container>
    </div>
  );
};

export default FooterSection;
