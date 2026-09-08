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
          Best <span className="about-hero-title-accent">3M Car Care Studio</span> in HSR Layout 
        </h1>

        <p className="about-hero-tagline">Driven by Care. Defined by Detail.</p>

        <p className="about-hero-subtitle">
          Great car care is about more than making a vehicle look good. It is about protecting the finish, maintaining the interior and keeping your car ready for everyday driving.
        </p>
        <p className="about-hero-subtitle">At Best 3M Car Care Studio in HSR Layout, we provide professional protection, detailing and styling solutions for car owners looking for quality vehicle care in Bangalore.</p>
        <p className="about-hero-subtitle">Our HSR Layout studio combines professional products, careful preparation and detail-focused workmanship.</p>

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
