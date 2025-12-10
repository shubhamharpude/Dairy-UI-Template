import React from "react";

export default function Products() {
  return (
    <div className="container my-5">

      <h2 className="text-center mb-4 fw-bold">Our Dairy Products</h2>
      <p className="text-center text-muted mb-5">
        Fresh & healthy dairy goods directly from the farm 🐄✨
      </p>

      <div className="row g-4">

        {/* Milk */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <div style={{ fontSize: "60px" }}>🥛</div>
            <h4 className="fw-bold mt-3">Fresh Milk</h4>
            <p className="text-muted">Pure, hygienic farm-fresh milk.</p>
            <button className="btn btn-primary px-4">Buy Now</button>
          </div>
        </div>

        {/* Ghee */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <div style={{ fontSize: "60px" }}>🧈</div>
            <h4 className="fw-bold mt-3">Organic Ghee</h4>
            <p className="text-muted">Traditional bilona A2 cow ghee.</p>
            <button className="btn btn-primary px-4">Buy Now</button>
          </div>
        </div>

        {/* Paneer */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <div style={{ fontSize: "60px" }}>🧀</div>
            <h4 className="fw-bold mt-3">Fresh Paneer</h4>
            <p className="text-muted">Soft & rich daily fresh paneer.</p>
            <button className="btn btn-primary px-4">Buy Now</button>
          </div>
        </div>

        {/* Curd */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <div style={{ fontSize: "60px" }}>🍶</div>
            <h4 className="fw-bold mt-3">Fresh Curd</h4>
            <p className="text-muted">Thick & creamy homemade curd.</p>
            <button className="btn btn-primary px-4">Buy Now</button>
          </div>
        </div>

        {/* Butter */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <div style={{ fontSize: "60px" }}>🧈</div>
            <h4 className="fw-bold mt-3">White Butter</h4>
            <p className="text-muted">Traditional churned white butter.</p>
            <button className="btn btn-primary px-4">Buy Now</button>
          </div>
        </div>

        {/* Cheese */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <div style={{ fontSize: "60px" }}>🧀</div>
            <h4 className="fw-bold mt-3">Cheese</h4>
            <p className="text-muted">Fresh, soft, and delicious cheese.</p>
            <button className="btn btn-primary px-4">Buy Now</button>
          </div>
        </div>

        {/* Lassi */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <div style={{ fontSize: "60px" }}>🥤</div>
            <h4 className="fw-bold mt-3">Lassi</h4>
            <p className="text-muted">Refreshing sweet & salted lassi.</p>
            <button className="btn btn-primary px-4">Buy Now</button>
          </div>
        </div>

        {/* Ice Cream */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <div style={{ fontSize: "60px" }}>🍨</div>
            <h4 className="fw-bold mt-3">Ice Cream</h4>
            <p className="text-muted">Creamy, rich flavored ice cream.</p>
            <button className="btn btn-primary px-4">Buy Now</button>
          </div>
        </div>

        {/* Flavored Milk */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 text-center p-4">
            <div style={{ fontSize: "60px" }}>🥛✨</div>
            <h4 className="fw-bold mt-3">Flavored Milk</h4>
            <p className="text-muted">Chocolate, strawberry & more.</p>
            <button className="btn btn-primary px-4">Buy Now</button>
          </div>
        </div>

      </div>
    </div>
  );
}
