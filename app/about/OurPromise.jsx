import { FaHandshake } from "react-icons/fa";
import "./OurPromise.css";

export default function OurPromise() {
  return (
    <section className="promise">
      <div className="promise-inner">
        <span className="promise-icon" aria-hidden>
          <FaHandshake />
        </span>

        <p className="section-eyebrow eyebrow-red">
          <span className="eyebrow-line" /> OUR PROMISE{" "}
          <span className="eyebrow-line" />
        </p>

        <h2 className="promise-title">Your Car Matters to Us</h2>

        <p className="promise-body">
          At 3M Car Care Studio Bangalore, our promise is straightforward:
          treat every vehicle with professional attention and respect.
        </p>
        <p className="promise-body">
          We believe trust is built through consistent workmanship, appropriate
          product selection, transparent communication and attention to the
          details customers care about.
        </p>
        <p className="promise-body">
          Whether your priority is protection, appearance, comfort or
          personalisation, our goal is to help you make an informed choice for
          your vehicle.
        </p>

        <div className="promise-tagline">
          <span>Quality</span>
          <span className="promise-dot" aria-hidden>
            •
          </span>
          <span>Care</span>
          <span className="promise-dot" aria-hidden>
            •
          </span>
          <span>Precision</span>
        </div>
      </div>
    </section>
  );
}
