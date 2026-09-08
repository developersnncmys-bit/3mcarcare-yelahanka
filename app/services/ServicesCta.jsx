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
          Whether you want to protect a new car, refresh your current vehicle, improve cabin comfort or give your car a different look, Professional 3M Car Care Services in HSR Layout gives you access to solutions for different vehicle-care requirements.
        </p>
        <p className="services-cta-text">From PPF and coatings to detailing, wraps, sun films and mats, our team can help you identify suitable professional car care for your vehicle.</p>
      <p className="services-cta-text">Visit our HSR Layout studio and discuss your requirements with our team</p>

        <div className="services-cta-actions">
          <BookNowButton className="btn btn-primary">
            BOOK YOUR SLOT <FiArrowRight />
          </BookNowButton>
          <a
            href="https://wa.me/918951100010"
            className="services-cta-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp /> WHATSAPP US
          </a>
        </div>

        <p className="services-cta-locations">
          Visit us at <strong>HSR Layout</strong>
        </p>
      </div>
    </section>
  );
}
