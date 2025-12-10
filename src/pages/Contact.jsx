import React from "react";

export default function Contact() {
  return (
    <div className="container my-5">

      <h2 className="text-center mb-4 fw-bold">Contact Us</h2>
      <p className="text-center text-muted mb-5">
        Have questions about our dairy products or services? We’re here to help!
      </p>

      <div className="row g-4">

        {/* Contact Details */}
        <div className="col-md-5">
          <div className="p-4 shadow rounded bg-white h-100">
            <h4 className="fw-bold mb-3">Get In Touch</h4>

            <p className="mb-2"><strong>📍 Address:</strong> Dairy Lane, Fresh City, India</p>
            <p className="mb-2"><strong>📞 Phone:</strong> +91 9876543210</p>
            <p className="mb-2"><strong>📧 Email:</strong> support@dairyapp.com</p>

            <hr />

            <h5 className="fw-bold">Business Hours</h5>
            <p className="mb-1">Mon - Sat: 6:00 AM - 10:00 PM</p>
            <p className="mb-1">Sunday: 7:00 AM - 5:00 PM</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-md-7">
          <div className="p-4 shadow rounded bg-white">
            <h4 className="fw-bold mb-3">Send Us a Message</h4>

            <form>
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input type="email" className="form-control" placeholder="Enter your email" />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Message</label>
                <textarea className="form-control" rows="4" placeholder="Your message here"></textarea>
              </div>

              <button type="submit" className="btn btn-success w-100 fw-bold">
                Submit Message
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
