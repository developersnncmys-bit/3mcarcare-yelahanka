"use client";

import { useState } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import "./Testimonials.css";

const reviews = [
  {
    quote:
      "Excellent service and attention to detail. The car looked clean, polished and professionally finished.",
    name: "Rahul K.",
    meta: "Ceramic Coating · Sarjapura",
    stars: 5,
  },
  {
    quote:
      "A smooth experience from consultation to delivery. The team explained the available protection options clearly.",
    name: "Priya S.",
    meta: "Paint Protection Film · HSR Layout",
    stars: 5,
  },
  {
    quote:
      "Very satisfied with the detailing quality and overall service. The vehicle looks refreshed and well maintained.",
    name: "Arjun M.",
    meta: "Complete Detailing · Sarjapura",
    stars: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = reviews.length;
  const current = reviews[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="testimonials">
      <div className="testimonials-bg" aria-hidden>
        <Image
          src="/images/blog-details-img-box-img-1.jpg"
          alt=""
          fill
          sizes="100vw"
          className="testimonials-bg-img"
        />
        <div className="testimonials-overlay" />
        <div className="testimonials-glow" />
      </div>

      <div className="testimonials-inner">
        <div className="testimonial-copy">
          <p className="section-eyebrow eyebrow-red">
            <span className="eyebrow-line" /> TESTIMONIALS
          </p>
          <h2 className="testimonial-title">
            Trusted Car Care <span className="accent">Experiences</span>
          </h2>
          <p className="testimonial-lede">
            Real feedback from customers who chose 3M Car Care Studio for
            protection, detailing and styling at our Sarjapura and HSR Layout
            studios.
          </p>

          <div className="testimonial-controls">
            <button
              className="testimonial-nav"
              onClick={prev}
              aria-label="Previous review"
            >
              <FiChevronLeft />
            </button>
            <span className="testimonial-index">
              <strong>{String(index + 1).padStart(2, "0")}</strong>
              <span className="index-sep">/</span>
              <span className="index-total">
                {String(total).padStart(2, "0")}
              </span>
            </span>
            <button
              className="testimonial-nav"
              onClick={next}
              aria-label="Next review"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>

        <article className="testimonial-card" key={index}>
          <FaQuoteLeft className="quote-mark" aria-hidden />

          <p
            className="testimonial-stars"
            aria-label={`${current.stars} out of 5 stars`}
          >
            {Array.from({ length: current.stars }).map((_, i) => (
              <FaStar key={i} />
            ))}
          </p>

          <blockquote className="testimonial-quote">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <footer className="testimonial-attribution">
            <div className="testimonial-avatar" aria-hidden>
              {current.name.charAt(0)}
            </div>
            <div>
              <p className="testimonial-name">{current.name}</p>
              <p className="testimonial-meta">{current.meta}</p>
            </div>
          </footer>
        </article>
      </div>
    </section>
  );
}
