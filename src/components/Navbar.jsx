// src/components/Navbar.jsx
import React from "react";
import { FaUser, FaShoppingCart, FaSearch } from "react-icons/fa";

export default function NavbarComponent() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow-sm py-3 text-dark">
      <div className="container">

        {/* Left Menu */}
        <div className="d-flex align-items-center">
          <ul className="navbar-nav me-auto d-none d-lg-flex">
            <li className="nav-item">
              <a className="nav-link fw-semibold text-decoration-underline" href="#concern"  style={{ color: "#8B4513" }}>
                Shop By Concern
              </a>
            </li>
            <li className="nav-item ms-3">
              <a className="nav-link fw-semibold" href="#shopall">
                Shop All
              </a>
            </li>
            <li className="nav-item ms-3">
              <a className="nav-link fw-semibold" href="#about">
                About Us
              </a>
            </li>
          </ul>
        </div>

        {/* Center Logo */}
        <a className="navbar-brand mx-auto" href="/">
          <img
            src="/images/logo.png"
            alt="MyBrand Logo"
            style={{ height: "50px" }}
          />
        </a>

        {/* Right Menu */}
        <div className="d-flex align-items-center">
          <ul className="navbar-nav ms-auto d-none d-lg-flex align-items-center">
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#blogs">
                Blogs
              </a>
            </li>
            <li className="nav-item ms-3">
              <a className="nav-link fw-semibold" href="#contact">
                Contact
              </a>
            </li>
            <li className="nav-item ms-3">
              <a className="nav-link" href="#login">
                <FaUser size={18} />
              </a>
            </li>
            <li className="nav-item ms-3">
              <a className="nav-link" href="#cart">
                <FaShoppingCart size={18} />
              </a>
            </li>
            <li className="nav-item ms-3">
              <a className="nav-link" href="#search">
                <FaSearch size={18} />
              </a>
            </li>
          </ul>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

      </div>
    </nav>
  );
}
