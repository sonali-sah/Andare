import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function OrganicSection() {
  return (
    <section
      className="py-5"
      style={{
        backgroundImage: "url('/images/gulab.webp')", // Add your image path
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: "20px",
        color: "white",
      }}
    >
      <div
        className="container text-center"
        style={{
          background: "rgba(0, 0, 0, 0.55)",
          borderRadius: "20px",
          padding: "3rem 2rem",
          boxShadow: "0 8px 24px rgba(0,0,0,0.7)",
        }}
      >
        <h2 className="fw-bold mb-4 fs-2 fs-md-1">
          Aandré Amelie:{" "}
          <span style={{ color: "#FFD700" }}>Committed To Organic Skincare</span>
        </h2>
        <p
          className="mb-5 mx-auto"
          style={{
            fontSize: "1.125rem",
            maxWidth: "850px",
            lineHeight: "1.6",
          }}
        >
          We deeply value and express our gratitude by prioritizing organic farming.
          Avoiding chemicals and artificial extracts, we ensure that every product
          reflects genuine quality and unaltered natural goodness. Experience skincare
          that is rooted in responsibility, authenticity, and appreciation for the farmers
          who make it possible.
        </p>

        {/* Icons Row */}
        <div className="row g-4 justify-content-center">
          {[  
            { img: "/images/im_1.jpeg", text: "100% Organic" },
            { img: "/images/im_2.png", text: "Neutral Certified" },
            { img: "/images/im_3.jpeg", text: "Chemicals Free" },
            { img: "/images/im_4.jpeg", text: "Cosmos Organic" },
            { img: "/images/im_5.jpeg", text: "Paraben Free" },
            { img: "/images/im_6.jpeg", text: "Not Tested on Animals" },
            { img: "/images/im_7.jpg", text: "Made in India" },
            { img: "/images/im_8.jpeg", text: "FDA Approved" },
          ].map((item, index) => (
            <div
              className="col-6 col-sm-4 col-md-3 col-lg-2"
              key={index}
              aria-label={item.text}
            >
              <div
                className="p-3 rounded-circle mx-auto d-flex justify-content-center align-items-center icon-hover"
                style={{
                  width: "90px",
                  height: "90px",
                  background: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(8px)",
                  border: "2px solid white",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  cursor: "default",
                }}
              >
                <img
                  src={item.img}
                  alt={item.text}
                  style={{ width: "50px", height: "50px", objectFit: "contain" }}
                />
              </div>
              <p className="mt-2 small fw-semibold text-white">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Additional styles */}
      <style jsx>{`
        .icon-hover:hover {
          transform: scale(1.15);
          box-shadow: 0 0 15px 3px rgba(255, 215, 0, 0.8);
          border-color: #ffd700;
          background: rgba(255, 255, 255, 0.3);
        }

        @media (max-width: 576px) {
          section {
            border-radius: 0;
          }
          div.container {
            padding: 2rem 1rem;
          }
        }
      `}</style>
    </section>
  );
}
