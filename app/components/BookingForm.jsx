"use client";

import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import "./BookingForm.css";

const serviceOptions = [
  "3M Paint Protection Film",
  "3M Sun Control Film",
  "3M Graphene Coating",
  "3M Ceramic Coating",
  "3M Car Detailing",
  "3M Anti-Corrosion Treatment",
  "3M Car Wraps",
  "3M Car Mats",
];

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="booking" id="book">
      <div className="booking-inner">
        <header className="section-head booking-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> BOOK YOUR CAR CARE SERVICE{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Tell Us What Your Car Needs</h2>
          <p className="booking-lede">
            Looking for PPF, coating, detailing, sun films, interior care or car styling? Send us your requirements and our team will help you choose a suitable solution.
          </p>
        </header>

        {submitted ? (
          <div className="booking-success">
            <h3>Thank you — we&rsquo;ve received your enquiry.</h3>
            <p>Our team will reach out shortly to confirm your appointment.</p>
          </div>
        ) : (
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="form-field">
                <span>Name</span>
                <input type="text" name="name" required placeholder="Your full name" />
              </label>
              <label className="form-field">
                <span>Phone Number</span>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+91 98765 43210"
                />
              </label>
            </div>

            <div className="form-row">
              <label className="form-field">
                <span>Select Location</span>
                <select name="location" required defaultValue="">
                  <option value="" disabled>
                    Choose a studio
                  </option>
                  <option value="sarjapura">Sarjapura</option>
                  <option value="hsr-layout">HSR Layout</option>
                </select>
              </label>
              <label className="form-field">
                <span>Select Service</span>
                <select name="service" required defaultValue="">
                  <option value="" disabled>
                    Choose a service
                  </option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="form-row">
              <label className="form-field">
                <span>Vehicle Make &amp; Model</span>
                <input
                  type="text"
                  name="vehicle"
                  required
                  placeholder="e.g. Hyundai Creta 2023"
                />
              </label>
              <label className="form-field">
                <span>Preferred Date</span>
                <input type="date" name="date" required />
              </label>
            </div>

            <button type="submit" className="booking-submit">
              SUBMIT ENQUIRY <FiArrowRight />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
