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
          <h2 className="section-title">Professional Care Your Car Deserves</h2>
        </header>

        <div className="intro-copy">
          <p>
            At 3M Car Care Studio, we help protect, maintain and enhance your
            vehicle with professional car care solutions designed for both new
            and regularly driven cars.
          </p>
          <p>
            Whether you want to protect your vehicle's paint from everyday road
            exposure, restore its appearance, refresh the cabin or personalise
            its exterior, our studios in Sarjapura and HSR Layout provide
            solutions tailored to your vehicle.
          </p>
          <p>
            Our services range from paint protection film and 3M paint
            protection film to professional coatings, auto interior cleaning,
            exterior detailing, sun control solutions and automotive styling.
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
