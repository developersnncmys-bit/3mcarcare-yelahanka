import Image from "next/image";
import Link from "next/link";
import { FiMapPin, FiPhone, FiClock, FiArrowRight } from "react-icons/fi";
import "./Locations.css";

const locations = [
  {
    slug: "sarjapura",
    city: "Sarjapura",
    image: "/images/blog-details-img-1.jpg",
    intro:
      "Looking for professional car protection, detailing or styling solutions around Sarjapura? Visit our Sarjapura studio for complete vehicle care, from graphene coating for cars and 3M ceramic coating for cars to detailing, PPF and interior solutions.",
    address: "[Add Sarjapura Address]",
    phone: "[Add Contact Number]",
    hours: "[Add Business Hours]",
  },
  {
    slug: "hsr-layout",
    city: "HSR Layout",
    image: "/images/car-detailing-in-nagasandra-complete-interior-and-exterior-guide.webp",
    intro:
      "Visit our HSR Layout studio for professional exterior and interior car care. Choose from PPF, coatings, 3M car care interior cleaning, 3M anti corrosion treatment, car wraps, mats and other premium vehicle care solutions.",
    address: "[Add HSR Layout Address]",
    phone: "[Add Contact Number]",
    hours: "[Add Business Hours]",
  },
];

export default function Locations() {
  return (
    <section className="locations" id="locations">
      <div className="locations-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> VISIT OUR CAR CARE STUDIOS{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Two Convenient Locations</h2>
        </header>

        <div className="location-grid">
          {locations.map((l) => (
            <article key={l.slug} className="location-card">
              <div className="location-card-media">
                <Image
                  src={l.image}
                  alt={`3M Car Care Studio ${l.city}`}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="location-card-img"
                />
                <div className="location-card-overlay" />
                <span className="location-city-tag">
                  <FiMapPin /> {l.city.toUpperCase()}
                </span>
              </div>

              <div className="location-card-body">
                <h3 className="location-name">
                  3M Car Care Studio — {l.city}
                </h3>
                <p className="location-intro">{l.intro}</p>

                <ul className="location-meta">
                  <li>
                    <FiMapPin className="location-meta-icon" />
                    <span>{l.address}</span>
                  </li>
                  <li>
                    <FiPhone className="location-meta-icon" />
                    <span>{l.phone}</span>
                  </li>
                  <li>
                    <FiClock className="location-meta-icon" />
                    <span>{l.hours}</span>
                  </li>
                </ul>

                <Link
                  href={`/locations/${l.slug}`}
                  className="location-btn"
                >
                  GET DIRECTIONS <FiArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
