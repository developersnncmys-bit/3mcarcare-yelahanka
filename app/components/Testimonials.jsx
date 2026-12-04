"use client";

import { useState, useEffect, useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import "./Testimonials.css";

const reviews = [
  {
    quote:
      "Excellent service and attention to detail. The car looked clean, polished and professionally finished.",
    name: "Rahul K.",
    service: "Ceramic Coating",
    location: "Yelahanka",
    stars: 5,
  },
  {
    quote:
      "Very professional team and good attention to the small details. The overall finish of the car was excellent.",
    name: "Priya S.",
    service: "Car Detailing",
    location: "Yelahanka",
    stars: 5,
  },
  {
    quote:
      "Good experience from booking to delivery. The team explained the service clearly and completed the work professionally.",
    name: "Arjun M.",
    service: "Paint Protection Film",
    location: "Yelahanka",
    stars: 5,
  },
];

const AVATAR_COLORS = ["#e30613", "#111111", "#444444"];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = reviews.length;
  const touchX = useRef(0);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 4500);
    return () => clearInterval(id);
  }, [paused, total]);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) next();
    else prev();
  };

  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  const positionFor = (i) => {
    if (i === index) return "active";
    if (i === prevIndex) return "prev";
    if (i === nextIndex) return "next";
    return "hidden";
  };

  return (
    <section
      className="tst"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="tst-dots" aria-hidden="true" />
      <div className="tst-inner">
        <header className="tst-head">
          <p className="section-eyebrow eyebrow-red tst-eyebrow">
            <span className="eyebrow-line" /> TESTIMONIALS{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="tst-title">
            What our customers{" "}
            <span className="tst-title-accent">say about us.</span>
          </h2>
          <p className="tst-sub">
            Real experiences from people who trusted us with their vehicles.
          </p>
        </header>

        <div
          className="tst-stage"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            className="tst-nav tst-nav-prev"
            onClick={prev}
            aria-label="Previous review"
          >
            <FiChevronLeft />
          </button>

          <div className="tst-deck">
            {reviews.map((r, i) => {
              const pos = positionFor(i);
              return (
                <article
                  key={i}
                  className={`tst-card is-${pos}`}
                  data-pos={pos}
                  onClick={() => pos !== "active" && setIndex(i)}
                  aria-hidden={pos !== "active"}
                >
                  <span className="tst-card-bar" aria-hidden="true" />
                  <span className="tst-card-quote" aria-hidden="true">
                    &ldquo;
                  </span>

                  <div
                    className="tst-stars"
                    aria-label={`${r.stars} out of 5 stars`}
                  >
                    {Array.from({ length: r.stars }).map((_, k) => (
                      <FaStar key={k} />
                    ))}
                  </div>

                  <blockquote className="tst-text">{r.quote}</blockquote>

                  <div className="tst-divider" aria-hidden="true" />

                  <footer className="tst-attr">
                    <div
                      className="tst-avatar"
                      style={{
                        background:
                          AVATAR_COLORS[i % AVATAR_COLORS.length],
                      }}
                      aria-hidden="true"
                    >
                      {r.name.charAt(0)}
                    </div>
                    <div className="tst-attr-body">
                      <p className="tst-name">{r.name}</p>
                      <p className="tst-meta">
                        <span>{r.service}</span>
                        <span className="tst-meta-sep" aria-hidden="true" />
                        <span>{r.location}</span>
                      </p>
                    </div>
                    <span className="tst-attr-badge">VERIFIED</span>
                  </footer>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="tst-nav tst-nav-next"
            onClick={next}
            aria-label="Next review"
          >
            <FiChevronRight />
          </button>
        </div>

        <div className="tst-dots-nav" role="tablist" aria-label="Reviews">
          {reviews.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`tst-dot${i === index ? " is-active" : ""}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to review ${i + 1}`}
            >
              <span className="tst-dot-fill" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
