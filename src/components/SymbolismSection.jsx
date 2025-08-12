import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

export default function SymbolismSection() {
  return (
    <section
      style={{
        backgroundColor: "#fdf7f2",
        padding: "3rem 1rem",
        fontFamily: "'Georgia', serif",
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Text Section */}
          <Col md={6} className="mb-4 mb-md-0">
            <h2
              style={{
                color: "#a0662f",
                fontWeight: "bold",
                fontSize: "1.8rem",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              The Symbolism Behind <br />
              Aandré Amelie
            </h2>
            <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "#333" }}>
              The name Aandré Amelie is a symbol of balance and duality. It
              draws from the story of two complementary forces—Aandré, embodying
              the warmth and energy of the sun, and Amelie, reflecting the calm
              and mystery of the moon. In our brand imagery,
            </p>

            <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "#333" }}>
              <strong>The Magic of Ganga Jal</strong> <br />
              Ganga Jal is a vital component of our formulation, infusing our
              toner with purity and positivity. We believe in the transformative
              power of this sacred water, which is used at every stage of
              production—enhancing our connection to nature and promoting
              vibrant skin health.
            </p>

            <Button
              variant="warning"
              style={{
                backgroundColor: "#a0662f",
                border: "none",
                padding: "0.6rem 1.5rem",
                fontWeight: "500",
              }}
            >
              Learn More
            </Button>
          </Col>

          {/* Image Section */}
          <Col md={6} className="text-center">
            <img
              src="/images/sss.jpg" // Replace with your actual image path
              alt="Aandré Amelie product packaging"
              className="img-fluid rounded shadow-sm"
              style={{ maxHeight: "350px", objectFit: "contain" }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
