"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiMapPin, FiPhone, FiArrowRight } from "react-icons/fi";
import "./Header.css";

const navLinks = [
  { label: "HOME", href: "/", active: true },
  { label: "ABOUT US", href: "#" },
  { label: "SERVICES", href: "#" },
  { label: "GALLERY", href: "#" },
  { label: "BLOG", href: "#" },
  { label: "CONTACT US", href: "#" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-top">
        <Link href="/" className="logo" aria-label="3M Car Care Studio home">
          <Image
            src="/images/logo-1.png"
            alt="3M Car Care Studio"
            width={180}
            height={45}
            priority
            className="logo-img"
          />
        </Link>

        <div className="navbar-locations">
          <div className="location-item">
            <FiMapPin className="location-icon" />
            <span>SARJAPURA</span>
          </div>

          <div className="location-item">
            <FiMapPin className="location-icon" />
            <span>HSR LAYOUT</span>
          </div>
        </div>

        <div className="navbar-contact">
          <div className="phone">
            <FiPhone className="phone-icon" />

            <div>
              <small>Call Us</small>
              <strong>+91 78997 12345</strong>
            </div>
          </div>

          <Link href="#book" className="appointment-btn">
            BOOK YOUR SLOT
            <FiArrowRight />
          </Link>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <nav className={`navbar-menu ${menuOpen ? "active" : ""}`}>
        {navLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`nav-link ${l.active ? "active" : ""}`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
