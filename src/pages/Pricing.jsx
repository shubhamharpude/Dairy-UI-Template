import React from "react";

export default function Pricing() {
  return (
    <div className="container my-5">

      {/* Heading */}
      <h2 className="text-center fw-bold mb-3">Our Dairy Pricing</h2>
      <p className="text-center text-muted mb-5">
        Choose the perfect dairy plan that fits your daily nutrition needs.
      </p>

      {/* Pricing Cards */}
      <div className="row g-4">

        {/* Plan 1 */}
        <div className="col-md-4">
          <div className="card shadow rounded border-0 h-100">
            <div className="card-body text-center p-4">
              <h4 className="fw-bold">Basic Milk Plan</h4>
              <h2 className="my-3 fw-bold text-success">₹30 / Litre</h2>
              <p className="text-muted">Fresh & pure cow milk daily</p>
              <ul className="list-unstyled mb-4">
                <li>✔ 100% Pure Cow Milk</li>
                <li>✔ No Preservatives</li>
                <li>✔ Morning Delivery</li>
              </ul>
              <button className="btn btn-success w-100 fw-bold">Choose Plan</button>
            </div>
          </div>
        </div>

        {/* Plan 2 (Best Seller) */}
        <div className="col-md-4">
          <div className="card shadow-lg border-success border-2 rounded h-100">
            <div className="card-body text-center p-4">
              <span className="badge bg-success text-white mb-2">Best Seller</span>
              <h4 className="fw-bold">Premium Milk Plan</h4>
              <h2 className="my-3 fw-bold text-success">₹45 / Litre</h2>
              <p className="text-muted">High-quality A2 milk from selected cows</p>
              <ul className="list-unstyled mb-4">
                <li>✔ A2 Cow Milk</li>
                <li>✔ Same-day Delivery</li>
                <li>✔ Full Nutrition Guaranteed</li>
              </ul>
              <button className="btn btn-success w-100 fw-bold">Choose Plan</button>
            </div>
          </div>
        </div>

        {/* Plan 3 */}
        <div className="col-md-4">
          <div className="card shadow rounded border-0 h-100">
            <div className="card-body text-center p-4">
              <h4 className="fw-bold">Family Combo Plan</h4>
              <h2 className="my-3 fw-bold text-success">₹999 / Month</h2>
              <p className="text-muted">Perfect monthly plan for families</p>
              <ul className="list-unstyled mb-4">
                <li>✔ 20 Litres Pack</li>
                <li>✔ Free Delivery</li>
                <li>✔ Priority Support</li>
              </ul>
              <button className="btn btn-success w-100 fw-bold">Choose Plan</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
