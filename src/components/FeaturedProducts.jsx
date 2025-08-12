import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function FeaturedProducts() {
  const [cart, setCart] = useState([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Smooth fade-in effect
    setTimeout(() => setVisible(true), 100);
  }, []);

  const products = [
    { id: 1, name: "Royal Rose Elixir", price: 2100, img: "/images/exp_1.jpeg" },
    { id: 2, name: "Glow Quench Elixir", price: 2100, img: "/public/images/exp_2.avif" },
    { id: 3, name: "Vital Grow Scalp", price: 2100, img: "/images/exp_3.webp" },
    { id: 4, name: "Acne Shield Elixir", price: 2100, img: "/images/exp_4.jpg" },
  ];

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    alert(`${product.name} added to cart!`);
  };

  return (
    <section className="py-5 bg-white">
      <div className="container text-center">
        <h6 className="text-muted">Popular Products</h6>
        <h2
          className="fw-bold mb-4"
          style={{
            color: "#8B4513",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Featured Products
        </h2>

        <div className="row g-4">
          {products.map((p, index) => (
            <div
              key={p.id}
              className={`col-12 col-sm-6 col-md-4 col-lg-3 ${visible ? "fade-in" : ""}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div
                className="card border-0 shadow-sm h-100"
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  transition: "transform 0.4s ease, box-shadow 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px) scale(1.03)";
                  e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 3px 12px rgba(0,0,0,0.05)";
                }}
              >
                <div style={{ overflow: "hidden" }}>
                  <img
                    src={p.img}
                    alt={p.name}
                    className="card-img-top"
                    style={{
                      height: "250px",
                      objectFit: "cover",
                      transition: "transform 0.4s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                <div className="card-body">
                  <h6 className="fw-semibold">{p.name}</h6>
                  <p className="fw-bold mb-3">₹{p.price.toFixed(2)}</p>
                  <button
                    className="btn w-100"
                    style={{
                      borderColor: "#8B4513",
                      color: "#8B4513",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "#8B4513";
                      e.currentTarget.style.color = "#fff";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "#8B4513";
                    }}
                    onClick={() => addToCart(p)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <span className="fw-bold">Cart Items:</span> {cart.length}
        </div>
      </div>

      {/* Smooth fade-in animation */}
      <style>
        {`
          .fade-in {
            opacity: 0;
            transform: translateY(20px);
            animation: fadeInUp 0.6s forwards;
          }
          @keyframes fadeInUp {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
}
