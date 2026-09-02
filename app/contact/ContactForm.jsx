"use client";

import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import "./ContactForm.css";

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

const studioOptions = ["Sarjapur", "HSR Layout"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="contact-form-section" id="enquiry">
      <div className="contact-form-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> SEND US YOUR ENQUIRY{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Tell Us What Your Car Needs</h2>
          <p className="contact-form-lede">
            Share a few details about your vehicle and the service you&rsquo;re
            interested in. Our team will get in touch to assist you.
          </p>
        </header>

        {submitted ? (
          <div className="contact-form-success">
            <h3>Thank you — we&rsquo;ve received your enquiry.</h3>
            <p>
              Our team will reach out to you shortly to discuss your
              requirement.
            </p>
          </div>
        ) : (
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="contact-form-row">
              <label className="contact-form-field">
                <span>
                  Your Name<em>*</em>
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your name"
                />
              </label>
              <label className="contact-form-field">
                <span>
                  Phone Number<em>*</em>
                </span>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="Enter your phone number"
                />
              </label>
            </div>

            <div className="contact-form-row">
              <label className="contact-form-field">
                <span>Email Address</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                />
              </label>
              <label className="contact-form-field">
                <span>Vehicle Make &amp; Model</span>
                <input
                  type="text"
                  name="vehicle"
                  placeholder="e.g. Hyundai Creta 2023"
                />
              </label>
            </div>

            <div className="contact-form-row">
              <label className="contact-form-field">
                <span>
                  Select Service<em>*</em>
                </span>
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
              <label className="contact-form-field">
                <span>
                  Preferred Studio<em>*</em>
                </span>
                <select name="studio" required defaultValue="">
                  <option value="" disabled>
                    Choose a studio
                  </option>
                  {studioOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="contact-form-field">
              <span>Tell Us About Your Requirement</span>
              <textarea
                name="message"
                rows={4}
                placeholder="Enter your message"
              />
            </label>

            <button type="submit" className="contact-form-submit">
              SUBMIT ENQUIRY <FiArrowRight />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
