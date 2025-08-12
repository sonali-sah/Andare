import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function SelfCareSection() {
  return (
    <section
      style={{
        backgroundColor: "#fffaf6",
        padding: "3rem 1rem",
        fontFamily: "'Georgia', serif",
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Left Image with custom border radius */}
          <Col md={6} className="text-center mb-4 mb-md-0">
            <img
              src="/images/full.jpg" // Replace with your actual image path
              alt="Aandre Amelie Self Care Product"
              className="img-fluid custom-rounded-image"
              style={{
                maxHeight: "360px",
                objectFit: "cover",
                boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
              }}
            />
          </Col>

          {/* Right Text Content */}
          <Col md={6}>
            <h2
              style={{
                color: "#a0662f",
                fontFamily: "'Playfair Display', serif",
                fontWeight: "bold",
                fontSize: "1.9rem",
              }}
            >
              Self-Care: Reclaim Your Power
            </h2>

            <p style={{ fontSize: "1rem", color: "#333", lineHeight: 1.6 }}>
              At Aandre Amelie, we prioritize your well-being and the power of
              self-care. It’s not just about routines; it’s about reconnecting
              with your true self and nurturing your body, mind, and soul. If
              something drains your energy, it’s time for a change.
            </p>

            <p style={{ fontSize: "1rem", color: "#333", lineHeight: 1.6 }}>
              Self-care is a vital act of self-respect and empowerment. It’s
              about finding joy in leisure and taking time for what makes you
              happy. Leisure is essential for unwinding, recharging, and staying
              connected to what brings you joy.
            </p>

            <p style={{ fontSize: "1rem", color: "#333", lineHeight: 1.6 }}>
              <strong style={{ color: "#a0662f" }}>Support On Your Journey:</strong>
              <br />
              We’re here to support you on this journey. Our products are crafted
              to enhance your well-being and align with your unique needs.
              Embrace self-care, cherish moments of leisure, and reclaim your
              energy. With every step, we’re here to help you shine in your most
              authentic, radiant self.
            </p>
          </Col>
        </Row>
      </Container>

      {/* Custom CSS for image shape */}
      <style>{`
        .custom-rounded-image {
          border-top-left-radius: 0;
          border-top-right-radius: 0;
          border-bottom-left-radius: 0;
          border-bottom-right-radius: 100px;
        }

        @media (max-width: 768px) {
          .custom-rounded-image {
            border-bottom-right-radius: 60px;
          }
        }
      `}</style>
    </section>
  );
}
