import Link from "next/link";
import Image from "next/image";
import {
  FiChevronRight,
  FiArrowRight,
  FiCheck,
  FiMapPin,
  FiAward,
  FiTool,
  FiHeadphones,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Faq from "../../components/Faq";
import ServicesCta from "../ServicesCta";
import "./ServiceDetail.css";

const trustChips = [
  { Icon: FiMapPin, label: "Yelahanka Studio" },
  { Icon: FiAward, label: "Certified 3M Products" },
  { Icon: FiTool, label: "Professional Installation" },
  { Icon: FiHeadphones, label: "Post-Service Support" },
];

export default function ServiceDetail({ service }) {
  const { hero, image, category, intro, sections, features, faqs } = service;

  return (
    <>
      {/* ============== HERO ============== */}
      <section className="svd-hero">
        <div className="svd-hero-bg">
          <Image
            src={image}
            alt={hero.titleLead}
            fill
            priority
            sizes="100vw"
            className="svd-hero-img"
          />
          <div className="svd-hero-overlay" />
          <div className="svd-hero-vignette" />
        </div>

        <span className="svd-hero-corner svd-hero-corner-tl" aria-hidden="true" />
        <span className="svd-hero-corner svd-hero-corner-tr" aria-hidden="true" />
        <span className="svd-hero-corner svd-hero-corner-bl" aria-hidden="true" />
        <span className="svd-hero-corner svd-hero-corner-br" aria-hidden="true" />

        <div className="svd-hero-inner">
          <nav aria-label="Breadcrumb" className="svd-breadcrumb">
            <Link href="/">Home</Link>
            <FiChevronRight />
            <Link href="/services">Services</Link>
            <FiChevronRight />
            <span>{hero.breadcrumb}</span>
          </nav>

          <div className="svd-hero-badges">
            <span className="svd-hero-cat">{category}</span>
            <span className="svd-hero-dot" aria-hidden="true" />
            <p className="svd-hero-eyebrow">
              <span className="svd-eyebrow-bar" />
              {hero.eyebrow}
            </p>
          </div>

          <h1 className="svd-hero-title">
            {hero.titleLead}{" "}
            <span className="svd-hero-title-accent">{hero.titleAccent}</span>
          </h1>

          <p className="svd-hero-tagline">{hero.tagline}</p>
          <p className="svd-hero-subtitle">{hero.subtitle}</p>

          <div className="svd-hero-ctas">
            <Link href="/contact#enquiry" className="svd-btn-primary">
              SEND AN ENQUIRY <FiArrowRight />
            </Link>
            <a
              href="https://wa.me/918951100010"
              target="_blank"
              rel="noopener noreferrer"
              className="svd-btn-ghost"
            >
              <FaWhatsapp /> WHATSAPP US
            </a>
          </div>
        </div>
      </section>

      {/* ============== FLOATING TRUST STRIP ============== */}
      <aside className="svd-trust" aria-label="Why choose our service">
        <div className="svd-trust-inner">
          <ul className="svd-trust-list">
            {trustChips.map(({ Icon, label }) => (
              <li key={label} className="svd-trust-item">
                <span className="svd-trust-icon" aria-hidden>
                  <Icon />
                </span>
                <span className="svd-trust-label">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* ============== INTRO ============== */}
      <section className="svd-intro">
        <div className="svd-intro-inner">
          <div className="svd-intro-left">
            <p className="svd-intro-label">
              <span className="svd-intro-label-bar" />
              OVERVIEW
            </p>
            <h2 className="svd-intro-title">{intro.title}</h2>
            <span className="svd-cat-pill">{category}</span>
          </div>
          <div className="svd-intro-right">
            <p className="svd-intro-body">{intro.body}</p>
          </div>
        </div>
      </section>

      {/* ============== SERVICE SHOWCASE ============== */}
      <section className="svd-showcase">
        <div className="svd-showcase-bg" aria-hidden="true" />
        <div className="svd-showcase-inner">
          <header className="svd-showcase-head">
            <p className="svd-showcase-eyebrow">
              <span className="svd-showcase-eyebrow-bar" />
              SERVICE HIGHLIGHTS
            </p>

            <h2 className="svd-showcase-title">
              The details that <span>matter.</span>
            </h2>

            <p className="svd-showcase-lead">
              Every service is built around precision, transparency and
              attention to detail — from the first inspection to the final
              handover.
            </p>
          </header>

          <div className="svd-showcase-grid">
            {sections.map((s, index) => (
              <article key={s.title} className="svd-showcase-card">
                <div className="svd-showcase-card-head">
                  <span className="svd-showcase-card-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="svd-showcase-card-rule"
                    aria-hidden="true"
                  />
                  <span className="svd-showcase-card-count">
                    /{String(sections.length).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="svd-showcase-card-title">{s.title}</h3>
                <p className="svd-showcase-card-text">{s.body}</p>
                <span
                  className="svd-showcase-card-tick"
                  aria-hidden="true"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============== FEATURES ============== */}
      {features && features.length > 0 && (
        <section className="svd-features">
          <div className="svd-features-inner">
            <header className="svd-features-head">
              <p className="svd-features-eyebrow">
                <span className="svd-eyebrow-bar" /> KEY FEATURES
              </p>
              <h2 className="svd-features-title">
                What&rsquo;s{" "}
                <span className="svd-features-title-accent">Included</span>
              </h2>
            </header>

            <ul className="svd-feature-grid">
              {features.map((f) => (
                <li key={f} className="svd-feature-card">
                  <span className="svd-feature-icon" aria-hidden>
                    <FiCheck />
                  </span>
                  <span className="svd-feature-text">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ============== INLINE CTA BANNER ============== */}
      <section className="svd-cta-strip">
        <div className="svd-cta-strip-inner">
          <div className="svd-cta-copy">
            <p className="svd-cta-eyebrow">
              <span className="svd-eyebrow-bar svd-eyebrow-bar-white" /> READY TO BOOK?
            </p>
            <h2 className="svd-cta-title">
              Talk to Our Team &{" "}
              <span className="svd-cta-title-accent">Reserve Your Slot</span>
            </h2>
            <p className="svd-cta-text">
              Visit us at Yelahanka, or send us an enquiry and our team will
              get in touch to plan your visit.
            </p>
          </div>
          <div className="svd-cta-actions">
            <Link href="/contact#enquiry" className="svd-btn-primary">
              SEND AN ENQUIRY <FiArrowRight />
            </Link>
            <a
              href="https://wa.me/918951100010"
              target="_blank"
              rel="noopener noreferrer"
              className="svd-btn-ghost svd-btn-ghost-dark"
            >
              <FaWhatsapp /> WHATSAPP US
            </a>
          </div>
        </div>
      </section>

      {/* ============== FAQ ============== */}
      {faqs && faqs.length > 0 && (
        <Faq
          eyebrow="QUESTIONS BEFORE YOU BOOK?"
          title="Frequently Asked Questions"
          items={faqs.map((f) => ({ q: f.q, a: f.a }))}
        />
      )}

      <ServicesCta />
    </>
  );
}
