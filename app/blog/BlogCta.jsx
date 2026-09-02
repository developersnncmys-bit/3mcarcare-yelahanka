import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import BookNowButton from "../components/BookNowButton";
import "./BlogCta.css";

export default function BlogCta() {
  return (
    <section className="blog-cta">
      <div className="blog-cta-bg" aria-hidden>
        <Image
          src="/images/hero-banner.png"
          alt=""
          fill
          sizes="100vw"
          className="blog-cta-img"
        />
        <div className="blog-cta-overlay" />
      </div>

      <div className="blog-cta-inner">
        <p className="section-eyebrow eyebrow-red">
          <span className="eyebrow-line" /> READY TO GET STARTED?
        </p>
        <h2 className="blog-cta-title">
          Give Your Car the{" "}
          <span className="blog-cta-title-accent">Care It Deserves</span>
        </h2>
        <p className="blog-cta-text">
          Looking for professional car protection, detailing or styling? Visit
          our Sarjapura or HSR Layout studio and let our team help you find
          the right solution for your vehicle.
        </p>

        <div className="blog-cta-actions">
          <Link href="/services" className="btn btn-primary">
            EXPLORE SERVICES <FiArrowRight />
          </Link>
          <BookNowButton className="btn btn-ghost">
            BOOK YOUR SLOT <FiArrowRight />
          </BookNowButton>
        </div>
      </div>
    </section>
  );
}
