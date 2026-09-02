"use client";

import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import "./Faq.css";

const defaultFaqs = [
  {
    q: "What services does 3M Car Care Studio offer?",
    a: "3M Car Care Studio offers PPF, ceramic and graphene coatings, car detailing, sun films, car wraps, anti-corrosion treatment and car mats.",
  },
  {
    q: "Is 3M Paint Protection Film good for new cars?",
    a: "Yes. 3M paint protection film helps protect your car's painted surfaces from minor scratches, stone chips and everyday road wear.",
  },
  {
    q: "What is the benefit of 3M Ceramic Coating for cars?",
    a: "3M ceramic coating for cars enhances paint gloss, adds surface protection and makes routine exterior maintenance easier.",
  },
  {
    q: "What does 3M Car Detailing include?",
    a: "3M car detailing provides professional interior and exterior care to help restore your car's cleanliness, shine and overall appearance.",
  },
  {
    q: "Do you provide car wraps and sun control films?",
    a: "Yes. We offer 3M car wraps, automotive wrap options and 3M sun control film for car solutions for vehicle styling and driving comfort.",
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
