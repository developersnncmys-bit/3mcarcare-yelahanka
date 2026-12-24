import Link from "next/link";
import Image from "next/image";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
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
   { label: "Graphene Shield Coating", href: "/services/graphene-coating" },
   { label: "Ceramic Coating", href: "/services/ceramic-coating" },
  { label: "Sun Control Film", href: "/services/sun-control-film" },
  { label: "Rodent Repellent Treatment", href: "/services/rodent-repellent-treatment" },
  { label: "Car Detailing", href: "/services/car-detailing" },
  { label: "Car Interior Cleaning", href: "/services/car-interior-cleaning" },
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
            Professional car protection, detailing, interior care and automotive styling solutions for your vehicle.
          </p>
          <ul className="footer-social">
            <li>
              <a
                href="https://www.instagram.com/3mcarcarestudio.sahakarnagar?hvrq=MTVueDJnYmZ3ZGxkNg%3D%3D&utm_source=qr"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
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
          <h4 className="footer-heading">OUR LOCATION</h4>
          <ul className="footer-locations">
            <li>
              <FiMapPin className="footer-icon" />
              <Link href="https://maps.app.goo.gl/mqtbsL6M7hdcKMky9" target="_blank" rel="noopener noreferrer">
                12th A, 1926 Cross, 8th Main Road,<br />
                Judicial Layout, Yelahanka,<br />
                Bengaluru, Karnataka 560065
              </Link>
            </li>
          </ul>

          <h4 className="footer-heading" style={{ marginTop: "22px" }}>
            CONTACT
          </h4>
          <ul className="footer-contact">
            <li>
              <FiPhone className="footer-icon" />
              +91 99453 59966
            </li>
            <li>
              <FiMail className="footer-icon" />
              3mcarcarejudiciallayout@gmail.com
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
          
        </div>
      </div>
    </footer>
  );
}
