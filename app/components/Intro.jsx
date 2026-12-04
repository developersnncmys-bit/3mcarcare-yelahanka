import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import "./Intro.css";

export default function Intro() {
  return (
    <section className="intro">
      <div className="intro-bg-accent" aria-hidden="true" />
      <div className="intro-inner">
        <div className="intro-media">
          <div className="intro-media-frame">
            <Image
              src="/images/ppf-vs-ceramic-coating-in-hsr-layout.png"
              alt="Inside Premium 3M Car Care Studio in Yelahanka"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
              className="intro-media-img"
            />
            <span className="intro-corner intro-corner-tl" aria-hidden="true" />
            <span className="intro-corner intro-corner-br" aria-hidden="true" />
          </div>

          <div className="intro-badge">
            <span className="intro-badge-value">10+</span>
            <span className="intro-badge-label">
              Years of
              <br />
              Expertise
            </span>
          </div>

          <div className="intro-floating-card">
            <FiCheckCircle className="intro-floating-icon" />
            <div>
              <strong>Authorised 3M Studio</strong>
              <span>Yelahanka, Bengaluru</span>
            </div>
          </div>
        </div>

        <div className="intro-content">
          <header className="intro-head">
            <p className="section-eyebrow">
              <span className="eyebrow-line" /> ABOUT US
            </p>
            <h2 className="section-title">
              Professional Car Care{" "}
              <span className="intro-title-accent">Your Vehicle Deserves</span>
            </h2>
          </header>

          <p className="intro-lead">
            At Premium 3M Car Care Studio in Yelahanka, we focus on protecting,
            maintaining and enhancing your vehicle with professional automotive
            care designed for modern cars.
          </p>

          <p className="intro-body">
            Our Yelahanka studio provides a complete range of 3M car care
            services — from Paint Protection Film and Graphene Coating to
            ceramic coating, sun control film, detailing, interior cleaning,
            anti-corrosion treatment, wraps and mats. Our trained professionals
            deliver careful, detail-focused workmanship so your vehicle looks
            and performs its best, every single day.
          </p>

          <div className="intro-cta">
            <Link href="/about" className="btn btn-primary">
              LEARN MORE ABOUT US <FiArrowRight />
            </Link>
            <Link href="/services" className="intro-link">
              Explore Services <FiArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
