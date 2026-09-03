"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FiArrowRight, FiX } from "react-icons/fi";
import "./BookingModal.css";

const serviceOptions = [
  "3M Paint Protection Film",
  "3M Sun Control Film",
  "3M Graphene Shield Coating",
  "3M Ceramic Coating",
  "3M Road & Triplet Treatment",
  "3M Car Interior Detailing",
  "3M Car Detailing",
  "3M Anti-Corrosion Treatment",
  "3M Car Wraps",
  "3M Car Mats",
];

export default function BookingModal({ onClose }) {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const firstFieldRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstFieldRef.current?.focus();
    }, 20);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      window.clearTimeout(focusTimer);
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    onClose();
    router.push("/thank-you");
  };

  const handleBackdrop = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <div
      className="booking-modal-backdrop"
      ref={dialogRef}
      onMouseDown={handleBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="booking-modal">
        <button
          type="button"
          className="booking-modal-close"
          onClick={onClose}
          aria-label="Close booking form"
        >
          <FiX />
        </button>

        {submitted ? (
          <div className="booking-modal-success">
            <h3 id="booking-modal-title">
              Thank you &mdash; we&rsquo;ve received your enquiry.
            </h3>
            <p>Our team will reach out shortly to confirm your appointment.</p>
            <button
              type="button"
              className="booking-modal-submit"
              onClick={onClose}
            >
              CLOSE
            </button>
          </div>
        ) : (
          <>
            <header className="booking-modal-head">
              <p className="booking-modal-eyebrow">
                <span className="eyebrow-line" /> BOOK YOUR SLOT{" "}
                <span className="eyebrow-line" />
              </p>
              <h3 id="booking-modal-title" className="booking-modal-title">
                Tell Us What Your Car Needs
              </h3>
              <p className="booking-modal-lede">
                Share a few details and our team will help you pick the right
                service.
              </p>
            </header>

            <form className="booking-modal-form" onSubmit={handleSubmit}>
              <div className="booking-modal-row">
                <label className="booking-modal-field">
                  <span>Name</span>
                  <input
                    ref={firstFieldRef}
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                  />
                </label>
                <label className="booking-modal-field">
                  <span>Phone Number</span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 98765 43210"
                  />
                </label>
              </div>

              <div className="booking-modal-row">
                <label className="booking-modal-field">
                  <span>Select Location</span>
                  <select name="location" required defaultValue="">
                    <option value="" disabled>
                      Choose a studio
                    </option>
                    <option value="sarjapura">Sarjapura</option>
                    <option value="hsr-layout">HSR Layout</option>
                  </select>
                </label>
                <label className="booking-modal-field">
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

              <div className="booking-modal-row">
                <label className="booking-modal-field">
                  <span>Vehicle Make &amp; Model</span>
                  <input
                    type="text"
                    name="vehicle"
                    required
                    placeholder="e.g. Hyundai Creta 2023"
                  />
                </label>
                <label className="booking-modal-field">
                  <span>Preferred Date</span>
                  <input type="date" name="date" required />
                </label>
              </div>

              <button type="submit" className="booking-modal-submit">
                SUBMIT ENQUIRY <FiArrowRight />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
