"use client";

import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import "./FindRightCare.css";

const carOptions = [
  "Hatchback",
  "Sedan",
  "SUV",
  "Luxury / Sports Car",
  "Commercial Vehicle",
  "Other",
];

const concernOptions = [
  "Paint protection for a new car",
  "Restore gloss & finish",
  "Interior cleaning & refresh",
  "Sun / heat control",
  "Underbody / anti-rust protection",
  "Styling & customisation",
  "Not sure — please recommend",
];

const locationOptions = ["Sarjapura", "HSR Layout"];

export default function FindRightCare() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="find-care" id="find-care">
      <div className="find-care-bg" aria-hidden />

      <div className="find-care-inner">
        <div className="find-care-copy">
          <p className="section-eyebrow eyebrow-red">
            <span className="eyebrow-line" /> FIND THE RIGHT CARE FOR YOUR CAR
          </p>
          <h2 className="find-care-title">
            Your Car Is Different.{" "}
            <span className="find-care-title-accent">So Are Its Needs.</span>
          </h2>

          <div className="find-care-body">
            <p>
              A new car, an everyday commuter and an older vehicle may require
              very different types of care. Our team can help you understand
              which 3M Car Care Services suit your vehicle based on its
              condition, usage and your priorities.
            </p>
            <p>
              You may be looking for paint protection film for a new car,
              graphene coating for a premium finish, ceramic coating for
              exterior care, or auto interior cleaning to refresh the cabin.
              Tell us what concerns you most about your car, and our team can
              guide you towards a suitable solution.
            </p>
          </div>
        </div>

        <form
          className="find-care-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <h3 className="find-care-form-title">Get a Personalised Recommendation</h3>

          {submitted ? (
            <div className="find-care-success">
              <p>
                Thanks — we&rsquo;ve noted your requirements. Our team will be
                in touch shortly with a recommendation.
              </p>
            </div>
          ) : (
            <>
              <label className="find-care-field">
                <span>Vehicle Type</span>
                <select name="vehicle" required defaultValue="">
                  <option value="" disabled>
                    Select your car
                  </option>
                  {carOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="find-care-field">
                <span>Your Concern</span>
                <select name="concern" required defaultValue="">
                  <option value="" disabled>
                    Select your concern
                  </option>
                  {concernOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="find-care-field">
                <span>Preferred Location</span>
                <select name="location" required defaultValue="">
                  <option value="" disabled>
                    Choose a studio
                  </option>
                  {locationOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <button type="submit" className="find-care-submit">
                GET A RECOMMENDATION <FiArrowRight />
              </button>

              <p className="find-care-hint">
                We&rsquo;ll get back to you within 24 hours during business
                days.
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
