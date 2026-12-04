"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./Services.css";

const services = [
  {
    shortLabel: "PPF",
    title: "3M Paint Protection Film",
    slug: "paint-protection-film",
    image: "/images/paint-protection-film.png",
  },
  {
    shortLabel: "Graphene Coating",
    title: "3M Graphene Shield Coating",
    slug: "graphene-coating",
    image:
      "/images/graphene-coating-in-kanakapura-road-a-complete-car-care-guide.webp",
  },
  {
    shortLabel: "Ceramic Coating",
    title: "3M Ceramic Coating",
    slug: "ceramic-coating",
    image: "/images/ceramic-car-3m.png",
  },
  {
    shortLabel: "Sun Control",
    title: "3M Sun Control Film",
    slug: "sun-control-film",
    image: "/images/sun-control-film.webp",
  },
  {
    shortLabel: "Rodent Repellent",
    title: "3M Rodent Repellent Treatment",
    slug: "rodent-repellent-treatment",
    image: "/images/car-rodent-repellent-treatment.png",
  },
  {
    shortLabel: "Car Detailing",
    title: "3M Car Detailing",
    slug: "car-detailing",
    image: "/images/car-detailing-in-hsr-layout.png",
  },
  {
    shortLabel: "Interior Cleaning",
    title: "3M Car Interior Cleaning",
    slug: "car-interior-cleaning",
    image: "/images/3m-interior-germkleen-treatment-bangalore.png",
  },
  {
    shortLabel: "Anti-Corrosion",
    title: "3M Anti-Corrosion Treatment",
    slug: "anti-corrosion",
    image: "/images/anti-corrosion.webp",
  },
  {
    shortLabel: "Car Wraps",
    title: "3M Car Wraps",
    slug: "car-wraps",
    image: "/images/3m-car-wraps-custom-styles-bangalore.png",
  },
  {
    shortLabel: "Car Mats",
    title: "3M Car Mats",
    slug: "car-mats",
    image: "/images/car-mats.png",
  },
];

export default function Services() {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(".service-card");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="services" id="services">
      <div className="services-inner">
        <header className="section-head services-head">
          <p className="section-eyebrow services-eyebrow">
            <span className="eyebrow-line" /> OUR SERVICES{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title services-title">
            Complete Car Care Solutions Under One Roof
          </h2>
          <p className="section-subtitle services-subtitle">
            Professional protection, appearance, comfort and maintenance — all
            at Premium 3M Car Care Studio in Yelahanka.
          </p>
        </header>

        <div className="services-carousel">
          <button
            type="button"
            className="services-nav services-nav-prev"
            onClick={() => scrollBy(-1)}
            disabled={atStart}
            aria-label="Previous services"
          >
            <FiChevronLeft />
          </button>

          <ul className="services-track" ref={trackRef}>
            {services.map((s, i) => (
              <li key={s.slug} className="service-card">
                <Link
                  href={`/services/${s.slug}`}
                  className="service-card-link"
                  aria-label={s.title}
                >
                  <div className="service-card-inner">
                    <div className="service-card-media">
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 240px"
                        className="service-card-img"
                      />
                    </div>
                    <div className="service-card-overlay" aria-hidden="true" />

                    <div className="service-card-number" aria-hidden="true">
                      <span>{String(i + 1).padStart(2, "0")}</span>
                    </div>

                    <div className="service-card-foot">
                      <div className="service-card-foot-strip">
                        <h3>{s.shortLabel}</h3>
                      </div>
                      <span className="service-card-cta">
                        Know More <FiArrowRight />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="services-nav services-nav-next"
            onClick={() => scrollBy(1)}
            disabled={atEnd}
            aria-label="Next services"
          >
            <FiChevronRight />
          </button>
        </div>

        <div className="services-cta">
          <Link href="/services" className="btn btn-outline services-cta-btn">
            VIEW ALL SERVICES <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
