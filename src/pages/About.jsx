import React from "react";

export default function About() {
  return (
    <div>

      {/* HEADER SECTION */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h1 className="fw-bold">About <span className="text-primary">DairyPro</span></h1>
          <p className="text-secondary mt-3">
            Delivering purity, freshness, and trust — straight from farm to your home.
          </p>
        </div>
      </section>

      {/* ABOUT IMAGE + TEXT */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-md-6 mb-4">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
                alt="Dairy Farm"
                className="img-fluid"
                style={{ maxWidth: "350px" }}
              />
            </div>

            <div className="col-md-6">
              <h2 className="fw-bold mb-3">Who We Are</h2>
              <p className="text-secondary">
                DairyPro is committed to providing fresh and pure dairy products to households and businesses.
                Our products are sourced directly from trusted farms and processed with strict quality control.
              </p>
              <p className="text-secondary">
                With years of experience in dairy farming and production, we guarantee unmatched taste, purity,
                and nutritional value in every product we offer.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-primary text-white py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Our Core Values</h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="p-4 shadow-sm bg-primary rounded">
                <h4 className="fw-bold">Freshness</h4>
                <p className="text-white-50">We deliver daily-fresh products directly from local farms.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 shadow-sm bg-primary rounded">
                <h4 className="fw-bold">Quality</h4>
                <p className="text-white-50">We maintain strict hygiene & quality control standards.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 shadow-sm bg-primary rounded">
                <h4 className="fw-bold">Trust</h4>
                <p className="text-white-50">Our customers trust us for purity & transparency.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Our Mission</h2>
          <p className="text-secondary mx-auto" style={{ maxWidth: "700px" }}>
            To bring healthy, pure, and high-quality dairy products to every household.
            We aim to build a healthier community by offering natural dairy nutrition 
            straight from farm to table.
          </p>
        </div>
      </section>

    </div>
  );
}
