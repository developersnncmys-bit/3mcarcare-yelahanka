import Link from "next/link";
import Image from "next/image";
import { FiChevronRight, FiArrowRight } from "react-icons/fi";
import BookNowButton from "../components/BookNowButton";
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
          Certified <span className="about-hero-title-accent">3M Car Care Studio</span> in Yelahanka
        </h1>

        <p className="about-hero-tagline">Backed by 100+ Years of 3M Innovation.</p>

        <p className="about-hero-subtitle">
          3M Car Care Studio in Yelahanka is a certified automotive care centre backed by 3M's trusted product range and over 100 years of global innovation in materials science and automotive solutions.
        </p>
        <p className="about-hero-subtitle">We offer professional-grade protection, detailing and styling services — from Paint Protection Film and Ceramic Coatings to Interior Cleaning, Sun Films and more.</p>
        <p className="about-hero-subtitle">Every service at our Yelahanka studio is delivered using genuine 3M products, applied by trained professionals who follow a disciplined process from preparation to final handover.</p>

        <div className="about-hero-ctas">
          <BookNowButton className="btn btn-primary">
            BOOK YOUR SLOT <FiArrowRight />
          </BookNowButton>
          <Link href="/services" className="btn btn-ghost">
            EXPLORE SERVICES <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
