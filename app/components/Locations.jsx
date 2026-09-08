import Image from "next/image";
import { FiMapPin, FiPhone, FiClock, FiArrowRight } from "react-icons/fi";
import "./Locations.css";

const locations = [
  {
    slug: "hsr-layout",
    city: "HSR Layout",
    image:
      "/images/car-detailing-in-nagasandra-complete-interior-and-exterior-guide.webp",
    intro:
      "Visit our HSR Layout studio for professional exterior and interior car care. Choose from PPF, coatings, 3M car care interior cleaning, 3M anti corrosion treatment, car wraps, mats and other premium vehicle care solutions.",
    address: (
  <>
    3M Car Care Studio, HSR Layout
    <br />
    7th Sector, Besides State Bank of Hyderabad
    <br />
    No. 991 & 992, 5th Main Rd
    <br />
    7th Sector, HSR Layout
    <br />
    Bengaluru, Karnataka - 560102
  </>
),
    phone: "+91 9167049834",
    hours: "Monday – Sunday | 9:00 AM – 8:00 PM",
    mapsLink:
      "https://maps.app.goo.gl/mqtbsL6M7hdcKMky9",
    mapEmbed:
      "https://maps.google.com/maps?q=3M%20Car%20Care%20HSR%20Layout%20Bangalore&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
];

export default function Locations() {
  return (
    <section className="locations" id="locations">
      <div className="locations-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> VISIT OUR CAR CARE STUDIO{" "}
            <span className="eyebrow-line" />
          </p>

          <h2 className="section-title">Visit Our 3M Car Care Studio in HSR Layout</h2>
          <p className="section-subtitle">
            Located in 7th Sector, HSR Layout, our studio provides a convenient destination for professional vehicle protection, detailing and styling services.
          </p>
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
                    <span>
                      <strong className="location-meta-label">Business Hours:</strong>{" "}
                      {l.hours}
                    </span>
                  </li>
                </ul>

                <div className="location-ctas">
                  <a
                    href={l.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="location-btn"
                  >
                    GET DIRECTIONS <FiArrowRight />
                  </a>
                  <a
                    href={`tel:${l.phone.replace(/\s+/g, "")}`}
                    className="location-btn location-btn-outline"
                  >
                    <FiPhone /> CALL US
                  </a>
                </div>
              </div>
            </article>
          ))}

          <div className="location-map">
            <iframe
              src={locations[0].mapEmbed}
              title={`Map — 3M Car Care Studio ${locations[0].city}`}
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <p className="location-footnote">
          Whether you need paint protection, coating, detailing, interior care or automotive styling, our team can help you select the right solution.
        </p>
      </div>
    </section>
  );
}