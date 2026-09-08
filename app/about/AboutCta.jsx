import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import BookNowButton from "../components/BookNowButton";
import "./AboutCta.css";

export default function AboutCta() {
  return (
    <section className="about-cta">
      <div className="about-cta-bg" aria-hidden>
        <Image
          src="/images/hero-banner.png"
          alt=""
          fill
          sizes="100vw"
          className="about-cta-img"
        />
        <div className="about-cta-overlay" />
      </div>

      <div className="about-cta-inner">
        <p className="section-eyebrow eyebrow-red">
          <span className="eyebrow-line" /> EXPERIENCE CAR CARE DONE RIGHT
        </p>
        <h2 className="about-cta-title">
          Your car is part of your everyday life.{" "}
          <span className="about-cta-title-accent">
            Give it the care it deserves.
          </span>
        </h2>
        <p className="about-cta-text">
          Your vehicle deserves more than a quick clean. It needs the right protection, maintenance and attention based on how you use it.
        </p>
        <p className="about-cta-text">Visit our HSR Layout studio for professional 3M car care services in Bangalore, including protection, coatings, detailing, interior care and styling.</p>

        <div className="about-cta-actions">
          <Link href="/services" className="btn btn-primary">
            EXPLORE OUR SERVICES <FiArrowRight />
          </Link>
          <BookNowButton className="btn btn-ghost">
            BOOK YOUR SLOT <FiArrowRight />
          </BookNowButton>
        </div>
      </div>
    </section>
  );
}
