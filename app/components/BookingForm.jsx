"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import "./BookingForm.css";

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

export default function BookingForm() {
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
    <section className="booking" id="book">
      <div className="booking-inner">
        <header className="section-head booking-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> BOOK YOUR CAR CARE SERVICE{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Tell Us What Your Car Needs</h2>
          <p className="booking-lede">
            Looking for PPF, coating, detailing, sun films, interior care or car
            styling? Send us your requirements and our team will help you choose
            a suitable solution.
          </p>
        </header>

        {status === "success" ? (
          <div className="booking-success">
            <h3>Thank you — we&rsquo;ve received your enquiry.</h3>
            <p>Our team will reach out shortly to confirm your appointment.</p>
          </div>
        ) : (
          <form className="booking-form" onSubmit={handleSubmit} noValidate>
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
                <select name="studio" required defaultValue="">
                  <option value="" disabled>
                    Choose a studio
                  </option>
                  <option value="Sarjapur">Sarjapur</option>
                  <option value="HSR Layout">HSR Layout</option>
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

            {status === "error" && (
              <p className="booking-error" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="booking-submit"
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
