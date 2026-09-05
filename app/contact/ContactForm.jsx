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

const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

export default function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState({ name: false, phone: false });

  const nameError =
    touched.name && name.trim().length < 2
      ? "Please enter your name (letters only)"
      : "";
  const phoneError =
    touched.phone && !/^\d{10}$/.test(phone)
      ? "Enter a valid 10-digit phone number"
      : "";

  const handleNameChange = (e) => {
    setName(e.target.value.replace(/[^A-Za-z\s]/g, ""));
  };

  const handlePhoneChange = (e) => {
    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    setTouched({ name: true, phone: true });
    if (name.trim().length < 2 || !/^\d{10}$/.test(phone)) return;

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
      setName("");
      setPhone("");
      setTouched({ name: false, phone: false });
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
                  value={name}
                  onChange={handleNameChange}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  autoComplete="name"
                  aria-invalid={Boolean(nameError)}
                />
                {nameError && (
                  <small className="field-error" role="alert">
                    {nameError}
                  </small>
                )}
              </label>
              <label className="contact-form-field">
                <span>
                  Phone Number<em>*</em>
                </span>
                <input
                  type="tel"
                  name="phone"
                  required
                  inputMode="numeric"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={handlePhoneChange}
                  onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                  autoComplete="tel"
                  maxLength={10}
                  aria-invalid={Boolean(phoneError)}
                />
                {phoneError && (
                  <small className="field-error" role="alert">
                    {phoneError}
                  </small>
                )}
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

            <input type="hidden" name="studio" value="HSR Layout" />

            <div className="contact-form-row">
              <label
                className="contact-form-field"
                style={{ gridColumn: "1 / -1" }}
              >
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
