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
              To deliver professional automotive care using 3M's certified products and 100+ years of proven science — protecting, maintaining and enhancing vehicles for every car owner in Yelahanka and Bangalore.
            </p>
            <p>
              We combine innovation with hands-on expertise to make quality car care accessible, reliable and customer-focused.
            </p>
          </article>

          <article className="mv-card mv-card-dark">
            <span className="mv-icon mv-icon-light" aria-hidden>
              <FaEye />
            </span>
            <h3 className="mv-card-title">Our Vision</h3>
            <p>
              To be the most trusted automotive care studio in Yelahanka — built on 3M's global legacy, consistently high service standards and long-term customer relationships.
            </p>
            <p>
              We aim to serve every car brand with equal dedication, transparent practices and results that speak for themselves.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
