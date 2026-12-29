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
  const {
    hero, image, category, intro, sections, features,
    productRange, coveragePackages, careTips,
    treatmentTiers,
    serviceProcess,
    faqs,
  } = service;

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
              href="https://wa.me/919945359966"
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

      {/* ============== PPF PRODUCT RANGE ============== */}
      {productRange && productRange.length > 0 && (
        <section className="svd-ppf-range">
          <div className="svd-ppf-range-inner">
            <header className="svd-ppf-range-head">
              <p className="svd-ppf-range-eyebrow">
                <span className="svd-eyebrow-bar" /> PRODUCT RANGE
              </p>
              <h2 className="svd-ppf-range-title">
                3M PPF <span className="svd-ppf-range-accent">Series Options</span>
              </h2>
              <p className="svd-ppf-range-lead">
                Four protection levels to match your vehicle and budget — all backed by 3M warranty.
              </p>
            </header>
            <div className="svd-ppf-range-grid">
              {productRange.map((p) => (
                <article
                  key={p.name}
                  className={`svd-ppf-range-card${p.tier === "Best" ? " svd-ppf-range-card--top" : ""}`}
                >
                  <div className="svd-ppf-card-hd">
                    <span className="svd-ppf-tier">{p.tier}</span>
                    <p className="svd-ppf-warranty-yr">
                      {p.warranty.split(" ")[0]}<span>yr</span>
                    </p>
                    <p className="svd-ppf-warranty-lbl">3M Warranty</p>
                  </div>
                  <div className="svd-ppf-card-bd">
                    <h3 className="svd-ppf-range-name">{p.name}</h3>
                    <p className="svd-ppf-range-meta">{p.thickness} · {p.finish}</p>
                    <ul className="svd-ppf-range-feat">
                      <li><FiCheck /><span>{p.stainResistance} stain resistance</span></li>
                      {p.hydrophobic && <li><FiCheck /><span>Hydrophobic coating</span></li>}
                      <li><FiCheck /><span>Self-healing technology</span></li>
                      <li><FiCheck /><span>High gloss clarity</span></li>
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============== PPF COVERAGE PACKAGES ============== */}
      {coveragePackages && coveragePackages.length > 0 && (
        <section className="svd-ppf-coverage">
          <div className="svd-ppf-coverage-inner">
            <header className="svd-ppf-coverage-head">
              <p className="svd-ppf-coverage-eyebrow">
                <span className="svd-eyebrow-bar" /> COVERAGE OPTIONS
              </p>
              <h2 className="svd-ppf-coverage-title">
                Protection <span className="svd-ppf-coverage-accent">Packages</span>
              </h2>
              <p className="svd-ppf-coverage-lead">
                From essential touch-point coverage to whole-car protection — pick what fits your car and driving habits.
              </p>
            </header>
            <ul className="svd-ppf-cov-list">
              {coveragePackages.map((pkg, i) => (
                <li
                  key={pkg.name}
                  className={`svd-ppf-cov-row${i === coveragePackages.length - 1 ? " svd-ppf-cov-row--featured" : ""}`}
                >
                  <span className="svd-ppf-cov-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="svd-ppf-cov-name">{pkg.name}</h3>
                  <div className="svd-ppf-cov-tags">
                    {pkg.coverage.split(", ").map((area, j) => (
                      <span key={j} className="svd-ppf-cov-tag">{area}</span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ============== PPF CARE TIPS ============== */}
      {careTips && careTips.length > 0 && (
        <section className="svd-ppf-care">
          <div className="svd-ppf-care-inner">
            <header className="svd-ppf-care-head">
              <p className="svd-ppf-care-eyebrow">
                <span className="svd-eyebrow-bar" /> MAINTENANCE GUIDE
              </p>
              <h2 className="svd-ppf-care-title">
                Care &amp; <span className="svd-ppf-care-accent">Maintenance</span>
              </h2>
              <p className="svd-ppf-care-lead">
                Keep your 3M Paint Protection Film in excellent condition with these care guidelines.
              </p>
            </header>
            <ul className="svd-ppf-care-list">
              {careTips.map((tip, i) => (
                <li key={i} className="svd-ppf-care-item">
                  <span className="svd-ppf-care-num" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="svd-ppf-care-text">{tip}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ============== CERAMIC TREATMENT TIERS ============== */}
      {treatmentTiers && treatmentTiers.length > 0 && (
        <section className="svd-cer-tiers">
          <div className="svd-cer-tiers-inner">
            <header className="svd-cer-tiers-head">
              <p className="svd-cer-tiers-eyebrow">
                <span className="svd-eyebrow-bar" /> TREATMENT OPTIONS
              </p>
              <h2 className="svd-cer-tiers-title">
                Choose Your <span className="svd-cer-tiers-accent">Package</span>
              </h2>
              <p className="svd-cer-tiers-lead">
                3M Ceramic Coating is available in three tiers — from a short-term refresh to long-term protection.
              </p>
            </header>
            <div className="svd-cer-tiers-grid">
              {treatmentTiers.map((tier) => (
                <article
                  key={tier.name}
                  className={`svd-cer-tier-card${tier.featured ? " svd-cer-tier-card--featured" : ""}`}
                >
                  <h3 className="svd-cer-tier-name">{tier.name}</h3>
                  <span className="svd-cer-tier-dur">{tier.duration}</span>
                  <p className="svd-cer-tier-product">{tier.product}</p>
                  <ul className="svd-cer-tier-list">
                    {tier.highlights.map((h, i) => (
                      <li key={i}><FiCheck /><span>{h}</span></li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============== GRAPHENE SERVICE PROCESS ============== */}
      {serviceProcess && serviceProcess.length > 0 && (
        <section className="svd-grph-process">
          <div className="svd-grph-process-inner">
            <header className="svd-grph-process-head">
              <p className="svd-grph-process-eyebrow">
                <span className="svd-eyebrow-bar" /> SERVICE PROCESS
              </p>
              <h2 className="svd-grph-process-title">
                How We <span className="svd-grph-process-accent">Apply It</span>
              </h2>
              <p className="svd-grph-process-lead">
                Every 3M Graphene Coating job follows a structured 15-step process — from the first wash to final vehicle handover.
              </p>
            </header>
            <ol className="svd-grph-process-grid">
              {serviceProcess.map((step, i) => (
                <li key={i} className="svd-grph-step">
                  <span className="svd-grph-step-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="svd-grph-step-label">{step}</span>
                </li>
              ))}
            </ol>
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
              href="https://wa.me/919945359966"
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
