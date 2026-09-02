import Link from "next/link";
import Image from "next/image";
import { FiChevronRight } from "react-icons/fi";
import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero-bg">
        <Image
          src="/images/about-img.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="about-hero-img"
        />
        <div className="about-hero-overlay" />
      </div>

      <div className="about-hero-inner">
          <div className="about-hero-meta">
        

          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link>
            <FiChevronRight />
            <span>About Us</span>
          </nav>

            <p className="about-hero-eyebrow">
            <span className="eyebrow-bar" />
            WHO WE ARE
          </p>
        </div>
        <h1 className="about-hero-title">
          About <span className="about-hero-title-accent">3M Car Care Studio</span> Bangalore
        </h1>

        <p className="about-hero-tagline">Driven by Care. Defined by Detail.</p>

        <p className="about-hero-subtitle">
          Great car care is about more than appearance. It is about protecting what you drive, preserving its finish and giving every detail the attention it deserves.
At 3M Car Care Studio Bangalore, we bring professional car protection, detailing and styling solutions closer to car owners through our studios in Sarjapura and HSR Layout.
        </p>

      
      </div>
    </section>
  );
}
