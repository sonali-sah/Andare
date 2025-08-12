// src/components/DiversitySection.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function DiversitySection() {
  const products = [
    {
      img: "/images/img_1.jpg",
      title: "Anti-Ageing Spray",
    },
    {
      img: "/images/img_2.jpg",
      title: "Pure Natural Spray",
    },
    {
      img: "/public/images/img_3.jpg",
      title: "Daily Brightness Spray",
    },
  ];

  return (
    <section className="py-5 text-center bg-light">
      <div className="container">
        {/* Heading */}
        <h2
          className="fw-bold mb-3"
          style={{ color: "#8B4513", fontFamily: "'Playfair Display', serif" }}
        >
          Embracing Diversity And Beauty
        </h2>

        {/* Description */}
        <p className="mb-5 text-muted" style={{ maxWidth: "800px", margin: "0 auto" }}>
          At Aandré Amelie, we believe that beauty lies in the harmony of contrasts and the unity of all differences. 
          Our skincare brand is inspired by the vibrant diversity of the world and the unique beauty that each individual possesses. 
          We don’t just create skincare; we celebrate every shade, every texture, and every soul.
        </p>

        {/* Product Cards */}
        <div className="row g-4">
          {products.map((p, idx) => (
            <div key={idx} className="col-12 col-md-4">
              <div
                className="card border-0 h-100 shadow-sm"
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
                }}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="img-fluid"
                  style={{
                    width: "100%",
                    height: "300px",
                    objectFit: "cover",
                  }}
                />
                <div className="card-body">
                  <h5 className="fw-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {p.title}
                  </h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
