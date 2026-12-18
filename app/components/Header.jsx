"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  FiMapPin,
  FiPhone,
  FiArrowRight,
  FiChevronDown,
} from "react-icons/fi";
import BookNowButton from "./BookNowButton";
import "./Header.css";

const serviceLinks = [
  { label: "Paint Protection Film", href: "/services/paint-protection-film" },
  { label: "Graphene Coating", href: "/services/graphene-coating" },
  { label: "Ceramic Coating", href: "/services/ceramic-coating" },
  { label: "Sun Control Film", href: "/services/sun-control-film" },
  {
    label: "Rodent Repellent Treatment",
    href: "/services/rodent-repellent-treatment",
  },
  { label: "Car Detailing", href: "/services/car-detailing" },
  {
    label: "Car Interior Cleaning",
    href: "/services/car-interior-cleaning",
  },
  
  { label: "Anti-Corrosion Treatment", href: "/services/anti-corrosion" },
  { label: "Car Wraps", href: "/services/car-wraps" },
  
  
  { label: "Car Mats", href: "/services/car-mats" },
];

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "SERVICES", href: "/services", children: serviceLinks },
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
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) setOpenSubmenu(null);
  }, [menuOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setOpenSubmenu(null);
  };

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
            <span>YELAHANKA</span>
          </div>
        </div>

        <div className="navbar-contact">
          <div className="phone">
            <FiPhone className="phone-icon" />

            <div>
              <small>Call Us</small>
              <strong>+91 99453 59966</strong>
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
          const hasChildren = Array.isArray(l.children) && l.children.length > 0;

          if (!hasChildren) {
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-link ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={closeAll}
              >
                {l.label}
              </Link>
            );
          }

          const isOpen = openSubmenu === l.href;
          return (
            <div
              key={l.href}
              className={`nav-item has-submenu ${isOpen ? "open" : ""}`}
            >
              <div className="nav-row">
                <Link
                  href={l.href}
                  className={`nav-link ${active ? "active" : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={closeAll}
                >
                  {l.label}
                </Link>
                <button
                  type="button"
                  className="nav-caret"
                  aria-label={`Toggle ${l.label.toLowerCase()} submenu`}
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenSubmenu(isOpen ? null : l.href)
                  }
                >
                  <FiChevronDown />
                </button>
              </div>
              <div className="nav-submenu" role="menu">
                {l.children.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="nav-submenu-link"
                    role="menuitem"
                    onClick={closeAll}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </nav>
    </header>
  );
}
