import Link from "next/link";
import Image from "next/image";
import { FiChevronRight } from "react-icons/fi";
import "./ContactHero.css";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-bg">
        <Image
          src="/images/hero-banner.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="contact-hero-img"
        />
        <div className="contact-hero-overlay" />
      </div>

      <div className="contact-hero-inner">
        <div className="contact-hero-meta">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link>
            <FiChevronRight />
            <span>Contact Us</span>
          </nav>

          <p className="contact-hero-eyebrow">
            <span className="eyebrow-bar" />
            GET IN TOUCH
          </p>
        </div>

        <h1 className="contact-hero-title">
          Contact{" "}
          <span className="contact-hero-title-accent">
            3M Car Care Studio
          </span>{" "}
          Bangalore
        </h1>

        <p className="contact-hero-tagline">
          Professional car care is just a call away. Connect with our team at
          Sarjapur or HSR Layout for the right care and protection for your
          car.
        </p>
      </div>
    </section>
  );
}
