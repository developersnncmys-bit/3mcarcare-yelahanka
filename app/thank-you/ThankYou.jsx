import Link from "next/link";
import { FiCheckCircle, FiArrowRight, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import "./ThankYou.css";

export default function ThankYou() {
  return (
    <section className="thankyou">
      <div className="thankyou-inner">
        <div className="thankyou-icon" aria-hidden>
          <FiCheckCircle />
        </div>

        <p className="section-eyebrow">
          <span className="eyebrow-line" /> ENQUIRY RECEIVED{" "}
          <span className="eyebrow-line" />
        </p>

        <h1 className="thankyou-title">
          Thank You for{" "}
          <span className="thankyou-title-accent">Reaching Out</span>
        </h1>

        <p className="thankyou-lede">
          We&rsquo;ve received your enquiry and our team at 3M Car Care Studio
          Bangalore will get in touch with you shortly to discuss your
          requirement.
        </p>

        <div className="thankyou-actions">
          <Link href="/" className="thankyou-home">
            BACK TO HOME <FiArrowRight />
          </Link>
          <a href="tel:+917899712345" className="thankyou-call">
            <FiPhone /> CALL NOW
          </a>
          <a
            href="https://wa.me/917899712345"
            target="_blank"
            rel="noopener noreferrer"
            className="thankyou-wa"
          >
            <FaWhatsapp /> WHATSAPP US
          </a>
        </div>
      </div>
    </section>
  );
}
