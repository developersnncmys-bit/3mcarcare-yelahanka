"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import BookNowButton from "./BookNowButton";
import "./BeforeAfter.css";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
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
    <section className="before-after">
      <div className="ba-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> SEE THE DIFFERENCE{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Professional Car Detailing Results</h2>
          <p className="ba-lede">
            Your car deserves more than a basic wash. Our professional detailing process focuses on restoring the vehicle's cleanliness, finish and overall presentation.
          </p>
          <p className="ba-lede">At Premium 3M Car Care Studio in HSR Layout, we pay attention to the details that make a visible difference, from exterior surfaces and paintwork to interior areas that collect dust and everyday dirt.</p>
          <p className="ba-lede">Experience a cleaner, fresher and professionally finished vehicle.</p>
        </header>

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
              sizes="(max-width: 1200px) 100vw, 1180px"
              className="ba-img ba-img-after"
              priority={false}
            />
            <span className="ba-tag ba-tag-after">AFTER</span>
          </div>

          <div
            className="ba-image ba-image-before"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <Image
              src="/images/before-img.png"
              alt="Before treatment"
              fill
              sizes="(max-width: 1200px) 100vw, 1180px"
              className="ba-img ba-img-before"
            />
            <span className="ba-tag ba-tag-before">BEFORE</span>
          </div>

          <div className="ba-divider" style={{ left: `${pos}%` }} aria-hidden>
            <div className="ba-handle">
              <FiChevronLeft />
              <FiChevronRight />
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={100}
            step={0.1}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Before / after comparison slider"
            className="ba-range"
          />
        </figure>

        <div className="ba-cta">
          <BookNowButton className="btn btn-primary">
            BOOK YOUR TRANSFORMATION <FiArrowRight />
          </BookNowButton>
        </div>
      </div>
    </section>
  );
}
