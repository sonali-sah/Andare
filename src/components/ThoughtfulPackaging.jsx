import React from "react";

export default function ThoughtfulPackaging() {
  return (
    <section
      className="d-flex flex-column flex-md-row align-items-center justify-content-center px-4 px-md-5 py-5"
      style={{
        background:
          "radial-gradient(circle at top left, #1a2446 0%, #0b1426 100%)",
        color: "white",
        minHeight: "400px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left Image with Arched Frame */}
      <div
        className="mb-4 mb-md-0 floating-image"
        style={{
          flex: "0 0 300px",
          maxWidth: "300px",
          borderRadius: "150px 150px 0 0", // arched top
          overflow: "hidden",
          border: "4px solid #d4c29a",
          boxShadow: "0 0 30px rgba(212, 194, 154, 0.7)",
          backgroundColor: "#fff",
        }}
      >
        <img
          src="/images/aadha.jpg" // Replace this with your new image path
          alt="Aandré Amelie sunrise and moon design"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      {/* Right Content */}
      <div
        className="ms-md-5"
        style={{ maxWidth: "600px", fontFamily: "'Georgia', serif" }}
      >
        <h2
          style={{
            fontWeight: "600",
            fontSize: "2rem",
            marginBottom: "1rem",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Thoughtful Packaging And Design
        </h2>

        <p style={{ fontSize: "1rem", lineHeight: 1.6, marginBottom: "1rem" }}>
          Our packaging and designs use warm and cool tones, blending the colors
          of a sunrise and sunset, to remind you of the connection between all
          things—the cycles of nature, the balance within us, and the beauty of
          diversity.
        </p>

        <p style={{ fontSize: "1rem", lineHeight: 1.6 }}>
          <strong>The heart symbol</strong> above our name represents our commitment
          to love and inclusivity, ensuring that everyone who encounters Aandré
          Amelie feels valued and cared for.
        </p>
      </div>

      {/* Subtle starry effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          backgroundImage:
            "radial-gradient(2px 2px at 10% 20%, #ffffff33, transparent), radial-gradient(1.5px 1.5px at 70% 60%, #ffffff22, transparent), radial-gradient(1.8px 1.8px at 40% 80%, #ffffff44, transparent)",
          zIndex: 0,
        }}
      />

      <style>
        {`
          @keyframes floatUpDown {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(15px);
            }
          }

          .floating-image {
            animation: floatUpDown 6s ease-in-out infinite;
          }

          @media (max-width: 767px) {
            .floating-image {
              max-width: 100%;
              flex: none;
              border-radius: 30px 30px 0 0;
              border-width: 3px;
              box-shadow: 0 0 15px rgba(212, 194, 154, 0.6);
            }
          }
        `}
      </style>
    </section>
  );
}
