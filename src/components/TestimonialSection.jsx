// TestimonialSection.js
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button } from "react-bootstrap";

const testimonials = [
  {
    name: "Redhima Sharma",
    rating: 5,
    text: "I spent too much time in the sun while in Goa, and my skin was a mess—red, itchy, and breaking out. I tried the Acne Shield Elixir, and within minutes, the redness and irritation calmed down. My skin felt soothed, and the rough texture visibly smoothed out. This spray is a lifesaver for sun-damaged skin.",
    bgColor: "#5e8c5a",
    textColor: "#ffffff",
  },
  {
    name: "Michael Smith",
    rating: 5,
    text: "Just had a fantastic experience with the local skin care spray! The formula was fresh and effective, especially the hydrating spray. It's definitely a must-try!",
    bgColor: "#b87843",
    textColor: "#ffffff",
  },
  {
    name: "Priya Patel",
    rating: 5,
    text: "This skincare line changed my routine. The Acne Shield Elixir reduced my redness overnight!",
    bgColor: "#5e8c5a",
    textColor: "#ffffff",
  },
  {
    name: "John Doe",
    rating: 5,
    text: "Excellent product! The hydration spray is so refreshing, and it actually works. Highly recommended.",
    bgColor: "#b87843",
    textColor: "#ffffff",
  },
];

const TestimonialSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerSlide = 2;
  const totalSlides = Math.ceil(testimonials.length / itemsPerSlide);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? 0 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? prev : prev + 1));
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const renderStars = (count) => "★".repeat(count);

  return (
    <Container className="my-5">
      <h2
        className="text-center mb-5"
        style={{
          color: "#9b6227",
          fontWeight: 600,
          fontSize: "2rem",
        }}
      >
        What Our Customer Say About Products
      </h2>

      <div className="position-relative">
        <Row className="d-flex justify-content-between align-items-stretch">
          {testimonials
            .slice(currentIndex * itemsPerSlide, (currentIndex + 1) * itemsPerSlide)
            .map((item, idx) => (
              <Col md={6} key={idx} className="mb-4">
                <div
                  style={{
                    backgroundColor: item.bgColor,
                    color: item.textColor,
                    borderRadius: "20px",
                    padding: "25px",
                    position: "relative",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  <div>
                    <h5 className="fw-bold">{item.name}</h5>
                    <div style={{ color: "gold", fontSize: "1.1rem" }}>{renderStars(item.rating)}</div>
                    <p style={{ marginTop: "10px", lineHeight: 1.5 }}>{item.text}</p>
                  </div>
                  <div
                    style={{
                      fontSize: "40px",
                      position: "absolute",
                      top: "15px",
                      right: "20px",
                      opacity: 0.2,
                    }}
                  >
                    ❝❞
                  </div>
                </div>
              </Col>
            ))}
        </Row>

        {/* Left Arrow */}
        <Button
          variant="link"
          onClick={handlePrev}
          style={{
            position: "absolute",
            top: "50%",
            left: "-10px",
            transform: "translateY(-50%)",
            fontSize: "24px",
            color: "#b87843",
            zIndex: 2,
          }}
          disabled={currentIndex === 0}
        >
          ❮
        </Button>

        {/* Right Arrow */}
        <Button
          variant="link"
          onClick={handleNext}
          style={{
            position: "absolute",
            top: "50%",
            right: "-10px",
            transform: "translateY(-50%)",
            fontSize: "24px",
            color: "#b87843",
            zIndex: 2,
          }}
          disabled={currentIndex === totalSlides - 1}
        >
          ❯
        </Button>
      </div>

      {/* Dots */}
      <div className="text-center mt-3">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <span
            key={idx}
            onClick={() => goToSlide(idx)}
            style={{
              height: "6px",
              width: "30px",
              margin: "0 4px",
              display: "inline-block",
              borderRadius: "4px",
              backgroundColor: idx === currentIndex ? "#b87843" : "#ddd",
              cursor: "pointer",
            }}
          />
        ))}
      </div>
    </Container>
  );
};

export default TestimonialSection;
