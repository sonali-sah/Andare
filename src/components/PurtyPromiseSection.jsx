import React from "react";
import { Container } from "react-bootstrap";

export default function PurityPromiseSection() {
  return (
    <section
      style={{
        backgroundImage: "url('/images/tree.jpg')", // Replace with your actual image path
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        padding: "5rem 1rem",
        color: "#fff",
        fontFamily: "'Georgia', serif",
      }}
    >
      {/* Dark overlay for contrast */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0, 0, 0, 0.5)",
          zIndex: 1,
        }}
      />

      <Container style={{ position: "relative", zIndex: 2, maxWidth: "900px" }}>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: "bold",
            fontSize: "2rem",
            marginBottom: "1.5rem",
          }}
        >
          Rooted In Purity: Our Promise To You
        </h2>

        <p style={{ fontSize: "1rem", lineHeight: 1.8 }}>
          At Aandré Amelie, we believe that great skincare starts with pure,
          natural ingredients. That’s why we work closely with farmers who grow
          the finest nuts, seeds, roots, petals, and more.
        </p>

        <p style={{ fontSize: "1rem", lineHeight: 1.8 }}>
          By choosing organic farming and avoiding harmful chemicals, we ensure
          that every product reflects true quality and natural goodness. This
          commitment is part of our philosophy—<em>All Shades, All Souls</em>—
          celebrating the beauty of every skin tone. When you choose Aandré
          Amelie, you’re choosing skincare that’s honest, responsible, and
          deeply connected to nature.
        </p>
      </Container>
    </section>
  );
}
