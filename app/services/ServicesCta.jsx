import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import BookNowButton from "../components/BookNowButton";
import "./ServicesCta.css";

export default function ServicesCta() {
  return (
    <section className="services-cta">
      <div className="services-cta-bg" aria-hidden>
        <Image
          src="/images/hero-banner.png"
          alt=""
          fill
          sizes="100vw"
          className="services-cta-img"
        />
        <div className="services-cta-overlay" />
      </div>

      <div className="services-cta-inner">
        <p className="section-eyebrow eyebrow-red">
          <span className="eyebrow-line" /> READY TO CARE FOR YOUR CAR?
        </p>
        <h2 className="services-cta-title">
          Professional Protection, Detailing &amp;{" "}
          <span className="services-cta-title-accent">Styling Starts Here</span>
        </h2>
        <p className="services-cta-text">
          Whether you want to protect a new car, restore the finish of your
          current vehicle, improve cabin comfort or give your car a completely
          different look, find the right solution with 3M Car Care Services.
          From coatings and PPF to detailing, wraps, sun films and mats — our
          team can help you choose professional care based on your
          vehicle&rsquo;s needs.
        </p>

        <div className="services-cta-actions">
          <BookNowButton className="btn btn-primary">
            BOOK YOUR SLOT <FiArrowRight />
          </BookNowButton>
          <a
            href="https://wa.me/917899712345"
            className="services-cta-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp /> WHATSAPP US
          </a>
        </div>

        <p className="services-cta-locations">
          Visit us at <strong>Sarjapura</strong> or <strong>HSR Layout</strong>
        </p>
      </div>
    </section>
  );
}
