// JoinUsSection.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Button } from "react-bootstrap";

const JoinUsSection = () => {
  return (
    <div
      style={{
        backgroundColor: "#b87843",
        backgroundImage: `url("https://www.transparenttextures.com/patterns/cartographer.png")`, // Optional subtle pattern
        backgroundRepeat: "repeat",
        padding: "80px 0",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <Container>
        <h2 className="fw-semibold mb-3" style={{ fontSize: "2rem" }}>
          Join Us On The Journey
        </h2>
        <p className="mb-4" style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1rem" }}>
          Join us on this journey of discovery and embrace the beauty of your own shade. <br />
          Aandré Amelié—where the sun meets the moon, and every soul finds its light.
        </p>
        <Button
          variant="light"
          style={{
            color: "#b87843",
            fontWeight: 500,
            padding: "10px 25px",
            borderRadius: "8px",
          }}
        >
          Join Us
        </Button>
      </Container>
    </div>
  );
};

export default JoinUsSection;
