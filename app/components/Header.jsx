"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FiMapPin, FiPhone, FiArrowRight } from "react-icons/fi";
import BookNowButton from "./BookNowButton";
import "./Header.css";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "SERVICES", href: "/services" },
  { label: "BLOG", href: "/blog" },
  { label: "CONTACT US", href: "/contact" },
];

function isActive(pathname, href) {
  if (!pathname) return false;
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (href === "/") return normalized === "/";
  return normalized === href || normalized.startsWith(`${href}/`);
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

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

          <BookNowButton className="appointment-btn">
            BOOK YOUR SLOT
            <FiArrowRight />
          </BookNowButton>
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
        {navLinks.map((l) => {
          const active = isActive(pathname, l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link ${active ? "active" : ""}`}
              aria-current={active ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
