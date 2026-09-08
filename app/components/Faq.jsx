"use client";

import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import "./Faq.css";

const defaultFaqs = [
  {
    q: "What services does 3M Car Care Studio offer?",
    a: "We provide 3M Paint Protection Film, Graphene Coating, Ceramic Coating, Sun Control Film, Rodent Repellent Treatment, Car Detailing, Interior Cleaning, Anti-Corrosion Treatment, Car Wraps and Car Mats.",
  },
  {
    q: "Is 3M Paint Protection Film suitable for new cars?",
    a: "Yes. Paint Protection Film is particularly useful for new vehicles because it helps protect vulnerable painted surfaces from stone chips, minor scratches and everyday road-related damage.",
  },
  {
    q: "What are the benefits of 3M Ceramic Coating?",
    a: "3M Ceramic Coating enhances the vehicle's gloss while adding a protective layer over the paint. It can also make the exterior easier to clean and maintain.",
  },
  {
    q: "What does professional car detailing include?",
    a: "Car detailing focuses on thoroughly cleaning and improving the vehicle's interior and exterior. Depending on the selected service, it can include exterior cleaning, paint care, interior cleaning and finishing.",
  },
  {
    q: "How do I book a car care service in HSR Layout?",
    a: "You can contact our team by phone or WhatsApp, or submit the enquiry form on our website. Share your vehicle details and preferred service, and our team will help you schedule an appointment.",
  },
];

export default function Faq({
  eyebrow = "ANSWER TO COMMON QUERIES",
  title = "Frequently Asked Questions",
  items = defaultFaqs,
}) {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq">
      <div className="faq-inner">
        <header className="section-head faq-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> {eyebrow}{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">{title}</h2>
        </header>

        <ul className="faq-list">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className={`faq-item ${isOpen ? "open" : ""}`}>
                <button
                  className="faq-question"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span>{f.q}</span>
                  {isOpen ? <FiMinus /> : <FiPlus />}
                </button>
                {isOpen && <p className="faq-answer">{f.a}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
