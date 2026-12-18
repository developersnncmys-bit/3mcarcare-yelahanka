"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";
import "./FloatingActions.css";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="floating-actions" aria-hidden={false}>
      <button
        type="button"
        onClick={scrollToTop}
        className={`fab fab-top ${showTop ? "visible" : ""}`}
        aria-label="Back to top"
      >
        <FiArrowUp />
      </button>

      <a
        href="tel:+919945359966"
        className="fab fab-call"
        aria-label="Call 3M Car Care Studio"
      >
        <FaPhoneAlt />
      </a>

      <a
        href="https://wa.me/919945359966?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%203M%20Car%20Care%20Studio."
        target="_blank"
        rel="noopener noreferrer"
        className="fab fab-whatsapp"
        aria-label="Chat with us on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
