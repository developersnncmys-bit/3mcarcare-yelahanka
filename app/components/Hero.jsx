import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import BookNowButton from "./BookNowButton";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <Image
          src="/images/hero-banner.png"
          alt="Premium 3M car care studio"
          fill
          priority
          sizes="100vw"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-inner">
        <p className="hero-eyebrow">
          <span className="eyebrow-bar" />
          PREMIUM CARE. PERFECT FINISH.
        </p>

        <h1 className="hero-title">
          Premium <span className="hero-title-accent">3M Car Care Studio</span>
          <br />
          in Sarjapura &amp; HSR Layout
        </h1>

        <p className="hero-subtitle">
          Professional Car Detailing, Protection &amp; Styling Solutions.
          <br />
          From advanced paint protection and premium coatings to interior
          detailing and automotive styling discover complete car care
          solutions at our Sarjapura and HSR Layout studios.
        </p>

        <div className="hero-ctas">
          <BookNowButton className="btn btn-primary">
            BOOK YOUR SLOT <FiArrowRight />
          </BookNowButton>
          <Link href="#services" className="btn btn-ghost">
            EXPLORE SERVICES <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
