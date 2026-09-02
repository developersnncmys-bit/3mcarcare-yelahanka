import { FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import BookNowButton from "./BookNowButton";
import "./CtaBanner.css";

export default function CtaBanner() {
  return (
    <section className="cta-banner">
      <div className="cta-banner-inner">
        <h2 className="cta-title">Your Car Deserves Professional Care</h2>
        <p className="cta-text">
          Protect the paint. Refresh the interior. Enhance the finish. Personalise the look. At 3M Car Care Studio, find professional car protection, detailing and styling solutions for your vehicle at our Sarjapura and HSR Layout locations.
        </p>
        <div className="cta-actions">
          <BookNowButton className="cta-btn cta-btn-primary">
            BOOK AN APPOINTMENT <FiArrowRight />
          </BookNowButton>
          <a
            href="https://wa.me/917899712345"
            className="cta-btn cta-btn-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp /> WHATSAPP US
          </a>
        </div>
      </div>
    </section>
  );
}
