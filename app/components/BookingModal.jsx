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
  "3M Rodent Repellent Treatment",
  "3M Car Interior Detailing",
  "3M Car Detailing",
  "3M Anti-Corrosion Treatment",
  "3M Car Wraps",
  "3M Car Mats",
];

const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

export default function BookingModal({ onClose }) {
  const router = useRouter();
  const [status, setStatus] = useState("idle"); // idle | sending | error
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState({ name: false, phone: false });
  const [minDate, setMinDate] = useState("");
  const firstFieldRef = useRef(null);

  useEffect(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    setMinDate(`${yyyy}-${mm}-${dd}`);
  }, []);
  const dialogRef = useRef(null);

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

      onClose();
      router.push("/thank-you");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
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

        <form className="booking-modal-form" onSubmit={handleSubmit} noValidate>
          <div className="booking-modal-row">
            <label className="booking-modal-field">
              <span>Name</span>
              <input
                ref={firstFieldRef}
                type="text"
                name="name"
                required
                placeholder="Your full name"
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
            <label className="booking-modal-field">
              <span>Phone Number</span>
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

          <input type="hidden" name="studio" value="hsr-layout" />

          <div className="booking-modal-row">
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
            <label className="booking-modal-field">
              <span>Vehicle Make &amp; Model</span>
              <input
                type="text"
                name="vehicle"
                required
                placeholder="e.g. Hyundai Creta 2023"
              />
            </label>
          </div>

          <div className="booking-modal-row">
            <label
              className="booking-modal-field"
              style={{ gridColumn: "1 / -1" }}
            >
              <span>Preferred Date</span>
              <input type="date" name="date" required min={minDate} />
            </label>
          </div>

          {status === "error" && (
            <p className="booking-modal-error" role="alert">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            className="booking-modal-submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "SENDING…" : "SUBMIT ENQUIRY"}{" "}
            <FiArrowRight />
          </button>
        </form>
      </div>
    </div>
  );
}
