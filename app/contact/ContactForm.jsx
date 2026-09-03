"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import "./ContactForm.css";

const serviceOptions = [
  "3M Paint Protection Film",
  "3M Sun Control Film",
  "3M Graphene Shield Coating",
  "3M Ceramic Coating",
  "3M Rodent Repellent Treatment",
  "3M Car Interior Detailing",
  "3M Car Detailing",
  "3M Anti-Corrosion Treatment",
  "3M Car Wraps",
  "3M Car Mats",
];

const studioOptions = ["Sarjapur", "HSR Layout"];

const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

export default function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch(`${API_URL}/api/send-enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json.error || `Request failed (${res.status})`);
      }

      setStatus("success");
      form.reset();
      router.push("/thank-you");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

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

        {status === "success" ? (
          <div className="contact-form-success">
            <h3>Thank you — we&rsquo;ve received your enquiry.</h3>
            <p>
              Our team will reach out to you shortly to discuss your
              requirement.
            </p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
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

            {status === "error" && (
              <p className="contact-form-error" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="contact-form-submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "SENDING…" : "SUBMIT ENQUIRY"}{" "}
              <FiArrowRight />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
