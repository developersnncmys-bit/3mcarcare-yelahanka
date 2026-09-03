import Image from "next/image";
import { FiPhone, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import "./ContactFinalCta.css";

export default function ContactFinalCta() {
  return (
    <section className="contact-final">
      <div className="contact-final-bg" aria-hidden>
        <Image
          src="/images/hero-banner.png"
          alt=""
          fill
          sizes="100vw"
          className="contact-final-img"
        />
        <div className="contact-final-overlay" />
      </div>

      <div className="contact-final-inner">
        <p className="section-eyebrow eyebrow-red">
          <span className="eyebrow-line" /> READY TO GIVE YOUR CAR BETTER CARE?
        </p>
        <h2 className="contact-final-title">
          Connect With Our Team &amp;{" "}
          <span className="contact-final-title-accent">
            Find the Right Solution
          </span>
        </h2>
        <p className="contact-final-text">
          Whether it&rsquo;s protection, detailing or styling, our team is
          ready to help you choose the right care for your vehicle. Visit 3M
          Car Care Studio Bangalore at Sarjapur or HSR Layout.
        </p>

        <div className="contact-final-actions">
          <a href="tel:+918951100010" className="contact-final-call">
            <FiPhone /> CALL NOW <FiArrowRight />
          </a>
          <a
            href="https://wa.me/918951100010"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-final-wa"
          >
            <FaWhatsapp /> WHATSAPP US
          </a>
        </div>
      </div>
    </section>
  );
}
