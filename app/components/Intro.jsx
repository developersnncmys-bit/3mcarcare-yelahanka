import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import "./Intro.css";

export default function Intro() {
  return (
    <section className="intro">
      <div className="intro-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> ABOUT US{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Professional Car Care Your Vehicle Deserves</h2>
        </header>

        <div className="intro-copy">
          <p>
           At Premium 3M Car Care Studio in HSR Layout, we focus on protecting, maintaining and enhancing your vehicle with professional automotive care solutions.
          </p>
          <p>
            Our HSR Layout studio provides a complete range of 3M car care services designed for modern vehicles. Whether you want to protect your new car's paint, improve its appearance, refresh the interior or enhance driving comfort, our trained professionals deliver careful and detail-focused workmanship.
          </p>
          <p>
            From 3M Paint Protection Film and Graphene Coating to ceramic coating, sun control film, car detailing, interior cleaning, anti-corrosion treatment, car wraps and car mats, we help you choose the right solution based on your vehicle and requirements.
          </p>
        </div>

        <div className="intro-cta">
          <Link href="/about" className="btn btn-outline">
            LEARN MORE ABOUT US <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
