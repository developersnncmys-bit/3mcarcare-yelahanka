import { FiMapPin, FiPhone, FiClock, FiArrowRight } from "react-icons/fi";
import "./StudiosVisit.css";

const studios = [
  {
    slug: "sarjapur",
    name: "3M Car Care Studio Sarjapur",
    intro:
      "Visit our Sarjapur studio for professional car protection, detailing, coatings, interior care and styling solutions.",
   address: (
  <>
    3M Car Care Studio, Sarjapur Road
    <br />
    Survey No. 48, Doddakannelli
    <br />
    Radha Reddy Layout Road
    <br />
    Opp. to Mana Seldon Apartment
    <br />
    Carmelaram Post, Sarjapur Road
    <br />
    Bangalore - 560035
  </>
),
    phone: "+91 8951100010",
    hours: "Mon – Sun · 9:00 AM – 8:00 PM",
    mapSrc:
      "https://maps.google.com/maps?q=3M%20Car%20Care%20Sarjapura%20Bangalore&t=&z=14&ie=UTF8&iwloc=&output=embed",
    directionsHref:
      "https://www.google.com/maps/dir/?api=1&destination=3M%20Car%20Care%20Sarjapura%20Bangalore",
  },
  {
    slug: "hsr-layout",
    name: "3M Car Care Studio HSR Layout",
    intro:
      "Looking for professional car care in HSR Layout? Visit our studio and speak with our team about the right protection, detailing or styling solution for your vehicle.",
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
    phone: "+91 8951100010",
    hours: "Mon – Sun · 9:00 AM – 8:00 PM",
    mapSrc:
      "https://maps.google.com/maps?q=3M%20Car%20Care%20HSR%20Layout%20Bangalore&t=&z=14&ie=UTF8&iwloc=&output=embed",
    directionsHref:
      "https://www.google.com/maps/dir/?api=1&destination=3M%20Car%20Care%20HSR%20Layout%20Bangalore",
  },
];

export default function StudiosVisit() {
  return (
    <section className="studios">
      <div className="studios-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> VISIT OUR STUDIOS{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Two Convenient Locations</h2>
          <p className="studios-lede">
            Choose the 3M Car Care Studio Bangalore location that is most
            convenient for you.
          </p>
        </header>

        <div className="studios-grid">
          {studios.map((s) => (
            <article key={s.slug} className="studio-card">
              <div className="studio-map">
                <iframe
                  src={s.mapSrc}
                  title={`Map — ${s.name}`}
                  width="100%"
                  height="100%"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="studio-body">
                <h3 className="studio-name">{s.name}</h3>
                <p className="studio-intro">{s.intro}</p>

                <ul className="studio-meta">
                  <li>
                    <FiMapPin className="studio-meta-icon" />
                    <span>{s.address}</span>
                  </li>
                  <li>
                    <FiPhone className="studio-meta-icon" />
                    <a href={`tel:${s.phone.replace(/\s+/g, "")}`}>
                      {s.phone}
                    </a>
                  </li>
                  <li>
                    <FiClock className="studio-meta-icon" />
                    <span>{s.hours}</span>
                  </li>
                </ul>

                <a
                  href={s.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-btn"
                >
                  GET DIRECTIONS <FiArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
