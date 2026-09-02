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
          in Bangalore
        </h1>

        <p className="services-hero-tagline">
          Protect. Enhance. Maintain Your Car.
        </p>

        <p className="services-hero-subtitle">
          Every drive exposes your vehicle to sunlight, dust, road debris,
          stains and everyday wear. Give it professional care designed to
          protect its surfaces, maintain its appearance and enhance your
          driving experience — at our Sarjapura and HSR Layout studios.
        </p>
      </div>
    </section>
  );
}
