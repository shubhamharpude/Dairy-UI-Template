import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3 sticky-top">
      <div className="container">

        {/* Brand Logo */}
        <Link className="navbar-brand d-flex align-items-center fw-bold fs-3 text-primary" to="/">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
            alt="logo"
            width="40"
            className="me-2"
          />
          Dairy<span className="text-dark">Pro</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#premiumNavbar"
          aria-controls="premiumNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div className="collapse navbar-collapse" id="premiumNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link className="nav-link fw-semibold px-3" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold px-3" to="/products">Products</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold px-3" to="/pricing">Pricing</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold px-3" to="/about">About Us</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold px-3" to="/contact">Contact</Link>
            </li>

          </ul>

          {/* CTA Button */}
          <Link className="btn btn-primary px-4 py-2 ms-lg-3 fw-semibold rounded-pill shadow-sm" to="/login">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
