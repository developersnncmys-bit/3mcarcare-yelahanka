"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import "./WhyChoose.css";

const reasons = [
  {
    title: "Professional Application",
    text: "Services carried out using professional methods with careful preparation and application.",
  },
  {
    title: "Complete Car Care",
    text: "Paint protection, coatings, detailing, interior care and styling — multiple solutions under one roof.",
  },
  {
    title: "Attention to Detail",
    text: "We focus on proper preparation, careful workmanship and a thorough final inspection.",
  },
  {
    title: "Interior & Exterior Solutions",
    text: "Maintain both the appearance and comfort of your vehicle with dedicated interior and exterior services.",
  },
  {
    title: "Customer-Focused Service",
    text: "We understand your requirements before recommending the right service for your vehicle.",
  },
  {
    title: "Consistent Quality",
    text: "An approach centred around consistent workmanship, professional processes and quality-focused care.",
  },
];

const MINI_STATS = [
  { value: "10+", label: "Years" },
  { value: "5K+", label: "Vehicles" },
  { value: "3M", label: "Authorised" },
];

export default function WhyChoose() {
  const listRef = useRef(null);
  const fillRef = useRef(null);
  const rowsRef = useRef([]);

  useEffect(() => {
    const listEl = listRef.current;
    const fillEl = fillRef.current;
    if (!listEl || !fillEl) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = listEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const readLine = vh * 0.55;
      const past = readLine - rect.top;
      const progress = Math.max(0, Math.min(1, past / rect.height));

      fillEl.style.transform = `scaleY(${progress})`;

      rowsRef.current.forEach((row) => {
        if (!row) return;
        const rRect = row.getBoundingClientRect();
        const rCenter = rRect.top + rRect.height * 0.5;
        if (rCenter < readLine) {
          row.dataset.passed = "true";
        } else {
          row.dataset.passed = "false";
        }
      });
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="why">
      <div className="why-grain" aria-hidden="true" />
      <div className="why-rule" aria-hidden="true" />

      <div className="why-inner">
        {/* ---------- LEFT: sticky editorial header ---------- */}
        <aside className="why-aside">
          <div className="why-aside-inner">
            <p className="why-eyebrow">
              <span className="why-eyebrow-num">06</span>
              <span className="why-eyebrow-bar" />
              REASONS
            </p>

            <h2 className="why-title">
              Six reasons you&apos;ll choose us —{" "}
              <span className="why-title-accent">and stay.</span>
            </h2>

            <p className="why-lede">
              Choosing the right studio matters when you&apos;re investing in
              your vehicle. We combine professional processes, trained
              technicians and detail-focused workmanship to deliver dependable
              car care.
            </p>

            <ul className="why-stats">
              {MINI_STATS.map((s) => (
                <li key={s.label}>
                  <span className="why-stat-value">{s.value}</span>
                  <span className="why-stat-label">{s.label}</span>
                </li>
              ))}
            </ul>

            <Link href="/about" className="why-link">
              More about our studio <FiArrowRight />
            </Link>
          </div>
        </aside>

        {/* ---------- RIGHT: rail + list ---------- */}
        <ol className="why-list" ref={listRef}>
          <span className="why-track" aria-hidden="true">
            <span className="why-track-fill" ref={fillRef} />
          </span>

          {reasons.map((r, i) => (
            <li
              key={r.title}
              className="why-row"
              data-passed="false"
              ref={(el) => {
                rowsRef.current[i] = el;
              }}
            >
              <span className="why-node" aria-hidden="true">
                <span className="why-node-dot" />
              </span>
              <div className="why-row-body">
                <h3 className="why-row-title">{r.title}</h3>
                <p className="why-row-text">{r.text}</p>
              </div>
              <FiArrowUpRight className="why-row-arrow" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
