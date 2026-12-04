"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiArrowRight, FiCheck, FiChevronsRight } from "react-icons/fi";
import BookNowButton from "./BookNowButton";
import "./BeforeAfter.css";

const BENEFITS = [
  "Deep exterior cleaning & finish restoration",
  "Interior dust, dirt & odour removal",
  "Professional-grade 3M products throughout",
  "Visibly cleaner, fresher vehicle on pickup",
];

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hinted, setHinted] = useState(false);
  const containerRef = useRef(null);

  const setFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    setHinted(true);
    const onMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      setFromClientX(clientX);
    };
    const stop = () => setDragging(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("mouseup", stop);
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", stop);
      window.removeEventListener("touchend", stop);
    };
  }, [dragging, setFromClientX]);

  const start = (e) => {
    setDragging(true);
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    setFromClientX(clientX);
  };

  return (
    <section className="ba">
      <div className="ba-dots" aria-hidden="true" />
      <div className="ba-inner">
        {/* ---------- LEFT: content ---------- */}
        <div className="ba-copy">
          <p className="section-eyebrow ba-eyebrow">
            <span className="eyebrow-line" /> BEFORE &amp; AFTER
          </p>

          <h2 className="ba-title">
            See the difference{" "}
            <span className="ba-title-accent">a detail makes.</span>
          </h2>

          <p className="ba-lede">
            Your car deserves more than a basic wash. At Premium 3M Car Care
            Studio in Yelahanka, we focus on the small things that add up to a
            visibly cleaner, fresher, professionally-finished vehicle.
          </p>

          <ul className="ba-benefits">
            {BENEFITS.map((text) => (
              <li key={text}>
                <span className="ba-check" aria-hidden="true">
                  <FiCheck />
                </span>
                {text}
              </li>
            ))}
          </ul>

          <blockquote className="ba-quote">
            <span className="ba-quote-mark" aria-hidden="true">
              &ldquo;
            </span>
            It&apos;s not clean until every detail says so.
          </blockquote>

          <div className="ba-cta">
            <BookNowButton className="btn btn-primary ba-cta-btn">
              BOOK YOUR DETAILING <FiArrowRight />
            </BookNowButton>
            <span className="ba-cta-hint">
              <FiChevronsRight /> Try the slider
            </span>
          </div>
        </div>

        {/* ---------- RIGHT: slider ---------- */}
        <div className="ba-slider-wrap">
          <div className="ba-slider-stage">
            <figure
              className="ba-compare"
              ref={containerRef}
              onMouseDown={start}
              onTouchStart={start}
            >
              <div className="ba-image ba-image-after">
                <Image
                  src="/images/after-img.png"
                  alt="After 3M treatment"
                  fill
                  sizes="(max-width: 900px) 100vw, 580px"
                  className="ba-img ba-img-after"
                />
                <span className="ba-chip ba-chip-after">After</span>
              </div>

              <div
                className="ba-image ba-image-before"
                style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              >
                <Image
                  src="/images/before-img.png"
                  alt="Before treatment"
                  fill
                  sizes="(max-width: 900px) 100vw, 580px"
                  className="ba-img ba-img-before"
                />
                <span className="ba-chip ba-chip-before">Before</span>
              </div>

              <div
                className={`ba-divider${hinted ? " is-hinted" : ""}`}
                style={{ left: `${pos}%` }}
                aria-hidden
              >
                <span className="ba-divider-line" />
                <div className="ba-handle">
                  <span className="ba-handle-dot" />
                </div>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                step={0.1}
                value={pos}
                onChange={(e) => {
                  setPos(Number(e.target.value));
                  setHinted(true);
                }}
                aria-label="Before / after comparison slider"
                className="ba-range"
              />
            </figure>

            <div className="ba-meter">
              <span className="ba-meter-label">Showing</span>
              <div className="ba-meter-bar">
                <span
                  className="ba-meter-fill"
                  style={{ width: `${pos}%` }}
                />
              </div>
              <span className="ba-meter-value">{Math.round(pos)}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
