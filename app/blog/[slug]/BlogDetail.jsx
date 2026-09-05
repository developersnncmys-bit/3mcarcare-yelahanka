import Link from "next/link";
import Image from "next/image";
import { FiChevronRight, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Faq from "../../components/Faq";
import BlogCta from "../BlogCta";
import "./BlogDetail.css";

export default function BlogDetail({ post }) {
  const { hero, image, category, primaryKeyword, intro, sections, faqs } = post;

  return (
    <>
      <section className="bd-hero">
        <div className="bd-hero-bg">
          <Image
            src={image}
            alt={`${hero.titleLead} ${hero.titleAccent}`}
            fill
            priority
            sizes="100vw"
            className="bd-hero-img"
          />
          <div className="bd-hero-overlay" />
        </div>

        <div className="bd-hero-inner">
          <nav aria-label="Breadcrumb" className="bd-breadcrumb">
            <Link href="/">Home</Link>
            <FiChevronRight />
            <Link href="/blog">Blog</Link>
            <FiChevronRight />
            <span>{hero.breadcrumb}</span>
          </nav>

          <p className="bd-hero-eyebrow">
            <span className="bd-eyebrow-bar" />
            {hero.eyebrow}
          </p>

          <h1 className="bd-hero-title">
            {hero.titleLead}{" "}
            <span className="bd-hero-title-accent">{hero.titleAccent}</span>
          </h1>

          {hero.tagline && <p className="bd-hero-tagline">{hero.tagline}</p>}

          <div className="bd-hero-meta">
            <span className="bd-cat-pill">{category}</span>
            {primaryKeyword && (
              <span className="bd-keyword">{primaryKeyword}</span>
            )}
          </div>
        </div>
      </section>

      <article className="bd-article">
        <div className="bd-article-inner">
          <div className="bd-intro">
            {intro.map((p, i) => (
              <p key={i} className="bd-lede">
                {p}
              </p>
            ))}
          </div>

          {sections.map((s) => (
            <section key={s.heading} className="bd-section">
              <h2 className="bd-h2">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="bd-body">
                  {p}
                </p>
              ))}
            </section>
          ))}

          <div className="bd-inline-cta">
            <div className="bd-inline-cta-copy">
              <p className="bd-inline-cta-eyebrow">
                <span className="bd-eyebrow-bar bd-eyebrow-bar-white" /> BOOK A
                CONSULTATION
              </p>
              <h3 className="bd-inline-cta-title">
                Talk to Our Team About Your Car
              </h3>
              <p className="bd-inline-cta-text">
                Visit our HSR Layout studio or send an enquiry — we&rsquo;ll
                help you pick the right solution for your vehicle.
              </p>
            </div>
            <div className="bd-inline-cta-actions">
              <Link href="/contact#enquiry" className="bd-btn-primary">
                SEND AN ENQUIRY <FiArrowRight />
              </Link>
              <a
                href="https://wa.me/918951100010"
                target="_blank"
                rel="noopener noreferrer"
                className="bd-btn-ghost"
              >
                <FaWhatsapp /> WHATSAPP US
              </a>
            </div>
          </div>
        </div>
      </article>

      {faqs && faqs.length > 0 && (
        <Faq
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          title="Frequently Asked Questions"
          items={faqs.map((f) => ({ q: f.q, a: f.a }))}
        />
      )}

      <BlogCta />
    </>
  );
}
