import Link from "next/link";
import Image from "next/image";
import { FiChevronRight } from "react-icons/fi";
import "./ServicesHero.css";

export default function ServicesHero() {
  return (
    <section className="services-hero">
      <div className="services-hero-bg">
        <Image
          src="/images/service-img.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="services-hero-img"
        />
        <div className="services-hero-overlay" />
      </div>

      <div className="services-hero-inner">
        <div className="services-hero-meta">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link>
            <FiChevronRight />
            <span>Services</span>
          </nav>

          <p className="services-hero-eyebrow">
            <span className="eyebrow-bar" />
            OUR SERVICES
          </p>
        </div>

        <h1 className="services-hero-title">
          Professional{" "}
          <span className="services-hero-title-accent">3M Car Care<br/> Services</span>{" "}
          in HSR Layout
        </h1>

        <p className="services-hero-tagline">
          Protect. Enhance. Maintain Your Car.
        </p>

        <p className="services-hero-subtitle">
          Every drive exposes your vehicle to sunlight, dust, road debris, stains and everyday wear.
        </p>
        <p className="services-hero-subtitle">
          At Professional 3M Car Care Services in HSR Layout, we provide professional vehicle protection, detailing, comfort and styling solutions designed around your car's needs.
        </p>
        <p className="services-hero-subtitle">From paint protection film and coatings to interior cleaning, sun control film and car wraps, our team helps you choose suitable care for your vehicle.</p>
      </div>
    </section>
  );
}
