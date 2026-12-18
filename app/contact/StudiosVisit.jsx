import { FiMapPin, FiPhone, FiClock, FiArrowRight } from "react-icons/fi";
import "./StudiosVisit.css";

const studios = [
  {
    slug: "hsr-layout",
    name: "3M Car Care Studio Yelahanka",
    intro:
      "Looking for professional car care in Yelahanka? Visit our studio and speak with our team about the right protection, detailing or styling solution for your vehicle.",
    address: (
  <>
    3M Car Care Studio
    <br />
    Besides State Bank of Hyderabad
    <br />
    No. 991 & 992, 5th Main Rd
    <br />
    7th Sector, Judicial Layout
    <br />
    Bengaluru, Karnataka - 560034
  </>
),
    phone: "+91 99453 59966",
    hours: "Mon – Sun · 9:00 AM – 8:00 PM",
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124359.55627151608!2d77.43631999726561!3d13.0842157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae19cb63839477%3A0x78cdbe0182251b7c!2s3M%20Car%20Care%20Studio%20-%20Car%20Detailing%2C%20PPF%2C%20Ceramic%20Coating%20and%20Graphene%20Coating%2C%20Judicial%20Layout%2C%20Bengaluru!5e0!3m2!1sen!2sin!4v1797588501067!5m2!1sen!2sin",
    directionsHref: "https://maps.app.goo.gl/UYWbt1oxJ4RPAVH27",
  },
];

export default function StudiosVisit() {
  return (
    <section className="studios">
      <div className="studios-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> VISIT OUR STUDIO{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Visit Our Studio</h2>
          <p className="studios-lede">
            Drop by 3M Car Care Studio Yelahanka for a walkthrough with our
            team.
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
