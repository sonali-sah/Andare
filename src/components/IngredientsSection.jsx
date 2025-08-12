import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const ingredients = [
  { name: "ROSEMARY", image: "/images/i_1.avif" },
  { name: "LEMON GRASS", image: "/images/i_2.jpg" },
  { name: "CURRY LEAVES", image: "/images/i_3.jpg" },
  { name: "BASIL", image: "/images/i_4.jpg" },
  { name: "TEA TREE", image: "/images/i_5.jpg" },
  { name: "JOJOBA OIL", image: "/images/i_7.jpg" },
  { name: "JOJOBA OIL", image: "/images/i_6.jpg" },
  { name: "ROSE", image: "/images/i_8.jpg" },
];

export default function IngredientsSection() {
  return (
    <section
      style={{
        backgroundColor: "#fff",
        padding: "3rem 1rem",
        fontFamily: "'Georgia', serif",
      }}
    >
      <Container>
        <h2
          className="text-start mb-4"
          style={{
            color: "#a0662f",
            fontFamily: "'Playfair Display', serif",
            fontWeight: "bold",
            fontSize: "1.9rem",
          }}
        >
          Our Ingredients
        </h2>
        <Row>
          {ingredients.map((item, index) => (
            <Col key={index} xs={6} md={3} className="mb-4">
              <Card
                className="text-center shadow-sm border-0 h-100"
                style={{
                  backgroundColor: "#f8f8f8",
                  borderRadius: "12px",
                  padding: "1rem",
                  transition: "transform 0.3s",
                }}
              >
                <Card.Img
                  variant="top"
                  src={item.image}
                  alt={item.name}
                  style={{
                    height: "80px",
                    objectFit: "contain",
                    marginBottom: "0.5rem",
                  }}
                />
                <Card.Body className="p-0">
                  <Card.Text
                    style={{
                      fontWeight: "500",
                      fontSize: "0.95rem",
                      color: "#333",
                    }}
                  >
                    {item.name}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
