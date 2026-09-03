import Link from "next/link";
import Image from "next/image";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import "./Footer.css";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const popularServices = [
  { label: "Paint Protection Film", href: "/services/paint-protection-film" },
  { label: "Sun Control Film", href: "/services/sun-control-film" },
  { label: "Graphene Coating", href: "/services/graphene-coating" },
  { label: "Ceramic Coating", href: "/services/ceramic-coating" },
  { label: "Car Detailing", href: "/services/car-detailing" },
  { label: "Anti-Corrosion Treatment", href: "/services/anti-corrosion" },
  { label: "Car Wraps", href: "/services/car-wraps" },
  { label: "Car Mats", href: "/services/car-mats" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label="3M Car Care Studio home">
            <Image
              src="/images/logo-1.png"
              alt="3M Car Care Studio"
              width={180}
              height={45}
              className="footer-logo-img"
            />
          </Link>
          <p className="footer-blurb">
            Professional car protection, detailing, interior care and automotive
            styling solutions available at Sarjapura and HSR Layout.
          </p>
          <ul className="footer-social">
            <li>
              <a href="#" aria-label="Facebook">
                <FaFacebookF />
              </a>
            </li>
            <li>
              <a href="#" aria-label="Instagram">
                <FaInstagram />
              </a>
            </li>
            <li>
              <a href="#" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
            </li>
            <li>
              <a href="#" aria-label="YouTube">
                <FaYoutube />
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">QUICK LINKS</h4>
          <ul>
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">POPULAR SERVICES</h4>
          <ul>
            {popularServices.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">OUR LOCATIONS</h4>
          <ul className="footer-locations">
            <li>
              <FiMapPin className="footer-icon" />
              <Link href="https://maps.app.goo.gl/nZnEVjUk9cr8n4Fw6" target="_blank" rel="noopener noreferrer">
                Sarjapura
              </Link>
            </li>
            <li>
              <FiMapPin className="footer-icon" />
              <Link href="https://maps.app.goo.gl/mqtbsL6M7hdcKMky9" target="_blank" rel="noopener noreferrer">
                HSR Layout
              </Link>
            </li>
          </ul>

          <h4 className="footer-heading" style={{ marginTop: "22px" }}>
            CONTACT
          </h4>
          <ul className="footer-contact">
            <li>
              <FiPhone className="footer-icon" />
              +91 78997 12345
            </li>
            <li>
              <FiMail className="footer-icon" />
              info@3mcarcarestudio.com
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>&copy; 2026 3M Car Care Studio. All Rights Reserved.</p>
          <p className="footer-credit">
            Developed by{" "}
            <a
              href="https://www.nakshatranamahacreations.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Nakshatra Namaha Creations
            </a>
          </p>
          <ul className="footer-legal">
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms">Terms &amp; Conditions</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
