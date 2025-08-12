import React from "react";
import Carousel from "react-bootstrap/Carousel";
import "bootstrap/dist/css/bootstrap.min.css";

const slides = [
  {
    img: "/images/slide1.jpg",
    subtitle: "Restart Your Life",
    title: "Edible Glow Quench Elixir Sip & Spray",
    description:
      "Deeply hydrate your skin with our advanced formula, specially crafted for your needs.",
  },
  {
    img: "/images/slide2..jpg",
    subtitle: "Glow Naturally",
    title: "Natural Radiance Boost",
    description:
      "A perfect blend of nature and science to nourish and protect your skin.",
  },
  {
    img: "/images/slide3..jpg",
    subtitle: "Feel the Freshness",
    title: "Hydra Refresh Mist",
    description:
      "Stay fresh all day with our refreshing mist, enriched with natural extracts.",
  },
];

export default function HeroSection() {
  return (
    <Carousel
      fade
      interval={4000}
      controls={false}
      indicators={true}
      pause={false}
      touch={true}
      slide={true}
      className="hero-carousel"
    >
      {slides.map((s, idx) => (
        <Carousel.Item key={idx}>
          <div
            style={{
              backgroundImage: `url('${s.img}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "100vh",
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
            }}
          >
            {/* Gradient Overlay */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background:
                  "linear-gradient(90deg, rgba(0,0,0,0.7) 30%, rgba(0,0,0,0.2) 80%)",
              }}
            ></div>

            {/* Caption */}
            <Carousel.Caption
              style={{
                zIndex: 2,
                textAlign: "left",
                maxWidth: "650px",
                left: "8%",
                bottom: "25%",
                animation: "fadeInUp 1s ease-in-out",
              }}
            >
              <p
                className="text-uppercase"
                style={{
                  letterSpacing: "0.08em",
                  fontSize: "0.9rem",
                  color: "#ffebcd",
                  fontWeight: 500,
                }}
              >
                {s.subtitle}
              </p>
              <h1
                className="fw-bold"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  lineHeight: 1.2,
                  color: "#fff",
                }}
              >
                {s.title}
              </h1>
              <p
                style={{
                  fontSize: "clamp(0.9rem, 2vw, 1.2rem)",
                  color: "#f5f5f5",
                  marginBottom: "1.5rem",
                }}
              >
                {s.description}
              </p>
              <button
                className="btn btn-lg"
                style={{
                  borderRadius: "50px",
                  padding: "12px 30px",
                  fontWeight: "600",
                  backgroundColor: "#ff7f50",
                  color: "#fff",
                  border: "none",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = "#ff6347";
                  e.target.style.transform = "scale(1.05)";
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = "#ff7f50";
                  e.target.style.transform = "scale(1)";
                }}
              >
                Browse Products
              </button>
            </Carousel.Caption>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
