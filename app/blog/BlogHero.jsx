import Link from "next/link";
import Image from "next/image";
import { FiChevronRight } from "react-icons/fi";
import "./BlogHero.css";

export default function BlogHero() {
  return (
    <section className="blog-hero">
      <div className="blog-hero-bg">
        <Image
          src="/images/blog-img.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="blog-hero-img"
        />
        <div className="blog-hero-overlay" />
      </div>

      <div className="blog-hero-inner">
        <div className="blog-hero-meta">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link>
            <FiChevronRight />
            <span>Blog</span>
          </nav>

          <p className="blog-hero-eyebrow">
            <span className="eyebrow-bar" />
            LATEST BLOGS
          </p>
        </div>

        <h1 className="blog-hero-title">
          Car Care Tips, Guides<br/> &amp;{" "}
          <span className="blog-hero-title-accent">Expert Insights</span>
        </h1>

        <p className="blog-hero-tagline">
          Expert advice to help you protect, maintain and enhance your car
          with confidence.
        </p>
      </div>
    </section>
  );
}
