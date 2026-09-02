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
              Our mission is to make professional car care a more dependable and satisfying experience. At 3M Car Care Studio Bangalore, we aim to combine quality products, careful preparation and professional application to help customers protect and maintain the vehicles they value.
            </p>
            <p>
              From auto interior cleaning and 3M car care interior cleaning to exterior protection and detailing, every service is approached with the same focus on care, precision and workmanship.
            </p>
          </article>

          <article className="mv-card mv-card-dark">
            <span className="mv-icon mv-icon-light" aria-hidden>
              <FaEye />
            </span>
            <h3 className="mv-card-title">Our Vision</h3>
            <p>
              Our vision is to build lasting relationships with car owners by becoming a trusted destination for professional vehicle care in Bangalore.
            </p>
            <p>
              We want every customer to feel confident about where their car is being cared for, how it is being handled and what they can expect from the selected treatment.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
