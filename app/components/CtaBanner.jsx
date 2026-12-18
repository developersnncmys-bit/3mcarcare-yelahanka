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
          Protect the paint. Refresh the interior. Improve driving comfort. Enhance the finish. Personalise your vehicle with professional 3M car care solutions.
        </p>
        <p className="cta-text">Choose Premium 3M Car Care Studio in Yelahanka for professional protection, detailing and automotive styling.</p>
        <div className="cta-actions">
          <BookNowButton className="cta-btn cta-btn-primary">
            BOOK AN APPOINTMENT <FiArrowRight />
          </BookNowButton>
          <a
            href="https://wa.me/919945359966"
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
