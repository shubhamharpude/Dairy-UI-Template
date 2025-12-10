import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container">

        <div className="row">

          {/* Logo + About */}
          <div className="col-md-4 mb-4">
            <h4 className="fw-bold">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
                alt="Milk Icon"
                width="35"
                className="me-2"
              />
              Dairy<span className="text-primary">Pro</span>
            </h4>
            <p className="text-white-50 mt-3">
              Fresh dairy products delivered daily. Quality milk, paneer, ghee,
              and more for healthy living.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white-50 text-decoration-none">Home</a></li>
              <li><a href="/products" className="text-white-50 text-decoration-none">Products</a></li>
              <li><a href="/pricing" className="text-white-50 text-decoration-none">Pricing</a></li>
              <li><a href="/contact" className="text-white-50 text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Products */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Our Products</h5>
            <ul className="list-unstyled">
              <li className="text-white-50">Milk & Cream</li>
              <li className="text-white-50">Paneer</li>
              <li className="text-white-50">Ghee</li>
              <li className="text-white-50">Curd & Lassi</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <p className="text-white-50 mb-1">📞 +91 98765 43210</p>
            <p className="text-white-50 mb-1">📧 support@dairypro.com</p>
            <p className="text-white-50">🏡 Pune, Maharashtra</p>
          </div>

        </div>

        <hr className="border-secondary" />

        {/* Footer Bottom */}
        <div className="text-center text-white-50 mt-3">
          © {new Date().getFullYear()} DairyPro. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}
