import React from "react";

export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6">
              <h1 className="fw-bold display-5">
                Fresh & Pure Dairy Products  
                <span className="text-primary"> Delivered Daily</span>
              </h1>
              <p className="mt-3 text-secondary">
                Get the highest-quality milk, paneer, ghee, curd, and more.
                100% pure, farm fresh, and delivered to your doorstep.
              </p>
              <a href="/products" className="btn btn-primary btn-lg mt-3 px-4">
                Explore Products
              </a>
            </div>

            <div className="col-md-6 text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
                alt="Dairy"
                width="280"
                className="img-fluid"
              />
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Our Premium Dairy Products</h2>

          <div className="row g-4">

            <div className="col-md-3">
              <div className="card shadow-sm border-0 p-3">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/168/168628.png"
                  className="card-img-top mx-auto"
                  alt="Milk"
                  style={{ width: "80px" }}
                />
                <h5 className="fw-bold mt-3">Fresh Milk</h5>
                <p className="text-secondary">Pure, fresh & nutritious milk.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm border-0 p-3">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/1046/1046857.png"
                  className="card-img-top mx-auto"
                  alt="Paneer"
                  style={{ width: "80px" }}
                />
                <h5 className="fw-bold mt-3">Paneer</h5>
                <p className="text-secondary">Soft and delicious paneer.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm border-0 p-3">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/706/706164.png"
                  className="card-img-top mx-auto"
                  alt="Ghee"
                  style={{ width: "80px" }}
                />
                <h5 className="fw-bold mt-3">Ghee</h5>
                <p className="text-secondary">Traditional pure ghee.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow-sm border-0 p-3">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2974/2974853.png"
                  className="card-img-top mx-auto"
                  alt="Curd"
                  style={{ width: "80px" }}
                />
                <h5 className="fw-bold mt-3">Curd</h5>
                <p className="text-secondary">Creamy & fresh curd.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="bg-primary text-white py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Why Choose DairyPro?</h2>
          <p className="mx-auto" style={{ maxWidth: "650px" }}>
            We deliver premium-quality dairy products sourced directly  
            from local farms. Every product is checked for purity, freshness,
            and nutrition. We ensure the best for your family.
          </p>
          <a href="/about" className="btn btn-light mt-3 px-4">
            Learn More
          </a>
        </div>
      </section>

    </div>
  );
}
