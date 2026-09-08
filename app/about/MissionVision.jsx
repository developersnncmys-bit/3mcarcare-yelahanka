import { FaBullseye, FaEye } from "react-icons/fa";
import "./MissionVision.css";

export default function MissionVision() {
  return (
    <section className="mv">
      <div className="mv-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> OUR MISSION &amp; VISION{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">What Drives Us Forward</h2>
        </header>

        <div className="mv-grid">
          <article className="mv-card">
            <span className="mv-icon" aria-hidden>
              <FaBullseye />
            </span>
            <h3 className="mv-card-title">Our Mission</h3>
            <p>
              Our mission is to make professional car care reliable, convenient and customer-focused.
            </p>
            <p>
              We combine quality products, proper preparation and professional application to help protect and maintain every vehicle.
            </p>
          </article>

          <article className="mv-card mv-card-dark">
            <span className="mv-icon mv-icon-light" aria-hidden>
              <FaEye />
            </span>
            <h3 className="mv-card-title">Our Vision</h3>
            <p>
              We aim to become a trusted destination for professional vehicle care in Bangalore.
            </p>
            <p>
              Our focus is on consistent workmanship, clear communication and customer satisfaction.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
