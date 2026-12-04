"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FiArrowRight,
  FiUser,
  FiPhone,
  FiTruck,
  FiCalendar,
  FiTool,
  FiClock,
  FiShield,
  FiAward,
  FiMapPin,
  FiCheckCircle,
} from "react-icons/fi";
import "./BookingForm.css";

const serviceOptions = [
  "3M Paint Protection Film",
  "3M Graphene Shield Coating",
  "3M Ceramic Coating",
  "3M Sun Control Film",
  "3M Rodent Repellent Treatment",
  "3M Car Detailing",
  "3M car interior cleaning",
  "3M Anti-Corrosion Treatment",
  "3M Car Wraps",
  "3M Car Mats",
];

const API_URL = process.env.NEXT_PUBLIC_API_URL || "";

const TRUST = [
  { icon: <FiClock />, label: "Response under 2 hours" },
  { icon: <FiShield />, label: "No booking fees" },
  { icon: <FiAward />, label: "10+ years expertise" },
];

export default function BookingForm() {
  const router = useRouter();
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [service, setService] = useState("");
  const [touched, setTouched] = useState({ name: false, phone: false });
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    setMinDate(`${yyyy}-${mm}-${dd}`);
  }, []);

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
      setVehicle("");
      setService("");
      setTouched({ name: false, phone: false });
      router.push("/thank-you");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section className="bf" id="book">
      <div className="bf-bg-orb bf-bg-orb-1" aria-hidden="true" />
      <div className="bf-bg-orb bf-bg-orb-2" aria-hidden="true" />

      <div className="bf-shell">
        <div className="bf-grid">
          {/* ============ LEFT: DARK HERO ============ */}
          <aside className="bf-hero">
            <p className="bf-eyebrow">
              <span className="bf-eyebrow-bar" />
              BOOK YOUR CAR IN
            </p>
            <h2 className="bf-title">
              Let&apos;s get your vehicle{" "}
              <span className="bf-title-accent">on the schedule.</span>
            </h2>
            <p className="bf-lede">
              Share a few details — our team will reach out within hours to
              confirm your appointment.
            </p>

            <ul className="bf-trust">
              {TRUST.map((t) => (
                <li key={t.label}>
                  <span className="bf-trust-icon">{t.icon}</span>
                  <span className="bf-trust-text">{t.label}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* ============ RIGHT: FORM BODY ============ */}
          <div className="bf-body">
          {status === "success" ? (
            <div className="bf-success">
              <span className="bf-success-icon">
                <FiCheckCircle />
              </span>
              <h3>Thanks — enquiry received.</h3>
              <p>Our team will reach out shortly to confirm your slot.</p>
            </div>
          ) : (
            <form className="bf-form" onSubmit={handleSubmit} noValidate>
              <input type="hidden" name="studio" value="Yelahanka" />

              <div className="bf-row">
                <div className="bf-field">
                  <span className="bf-field-icon">
                    <FiUser />
                  </span>
                  <input
                    type="text"
                    name="name"
                    id="bf-name"
                    required
                    placeholder=" "
                    value={name}
                    onChange={handleNameChange}
                    onBlur={() =>
                      setTouched((t) => ({ ...t, name: true }))
                    }
                    autoComplete="name"
                    aria-invalid={Boolean(nameError)}
                  />
                  <label htmlFor="bf-name" className="bf-field-label">
                    Full name
                  </label>
                  {nameError && (
                    <small className="bf-field-error" role="alert">
                      {nameError}
                    </small>
                  )}
                </div>

                <div className="bf-field">
                  <span className="bf-field-icon">
                    <FiPhone />
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    id="bf-phone"
                    required
                    inputMode="numeric"
                    placeholder=" "
                    value={phone}
                    onChange={handlePhoneChange}
                    onBlur={() =>
                      setTouched((t) => ({ ...t, phone: true }))
                    }
                    autoComplete="tel"
                    maxLength={10}
                    aria-invalid={Boolean(phoneError)}
                  />
                  <label htmlFor="bf-phone" className="bf-field-label">
                    Phone number
                  </label>
                  {phoneError && (
                    <small className="bf-field-error" role="alert">
                      {phoneError}
                    </small>
                  )}
                </div>
              </div>

              <div className="bf-row">
                <div
                  className={`bf-field bf-field-select${
                    service ? " has-value" : ""
                  }`}
                >
                  <span className="bf-field-icon">
                    <FiTool />
                  </span>
                  <select
                    name="service"
                    id="bf-service"
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option value="" disabled>
                      &nbsp;
                    </option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="bf-service" className="bf-field-label">
                    Select service
                  </label>
                </div>

                <div className="bf-field">
                  <span className="bf-field-icon">
                    <FiTruck />
                  </span>
                  <input
                    type="text"
                    name="vehicle"
                    id="bf-vehicle"
                    required
                    placeholder=" "
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                  />
                  <label htmlFor="bf-vehicle" className="bf-field-label">
                    Vehicle make &amp; model
                  </label>
                </div>
              </div>

              <div className="bf-row bf-row-single">
                <div className="bf-field bf-field-date has-value">
                  <span className="bf-field-icon">
                    <FiCalendar />
                  </span>
                  <input
                    type="date"
                    name="date"
                    id="bf-date"
                    required
                    min={minDate}
                  />
                  <label htmlFor="bf-date" className="bf-field-label">
                    Preferred date
                  </label>
                </div>
              </div>

              {status === "error" && (
                <p className="bf-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="bf-submit"
                disabled={status === "sending"}
              >
                <span>
                  {status === "sending" ? "SENDING…" : "SUBMIT ENQUIRY"}
                </span>
                <span className="bf-submit-arrow">
                  <FiArrowRight />
                </span>
              </button>
            </form>
          )}
          </div>
        </div>

        {/* ============ FOOTER CONTACT BAR ============ */}
        <footer className="bf-foot">
          <a href="tel:+919740015736" className="bf-foot-item">
            <span className="bf-foot-icon">
              <FiPhone />
            </span>
            <span>
              <small>Call us</small>
              <strong>+91 97400 15736</strong>
            </span>
          </a>
          <span className="bf-foot-sep" aria-hidden="true" />
          <div className="bf-foot-item">
            <span className="bf-foot-icon">
              <FiMapPin />
            </span>
            <span>
              <small>Visit the studio</small>
              <strong>Yelahanka, Bengaluru</strong>
            </span>
          </div>
          <span className="bf-foot-sep" aria-hidden="true" />
          <p className="bf-foot-note">
            We&apos;ll never share your details.
          </p>
        </footer>
      </div>
    </section>
  );
}
