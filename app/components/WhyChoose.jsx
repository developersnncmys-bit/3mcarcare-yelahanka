import Image from "next/image";
import {
  FaTools,
  FaCarSide,
  FaSearchPlus,
  FaCouch,
  FaClock,
  FaUser,
  FaAward,
} from "react-icons/fa";
import "./WhyChoose.css";

const reasons = [
  {
    Icon: FaTools,
    title: "Professional Application",
    text: "Our services are carried out using professional methods with careful preparation and application.",
  },
  {
    Icon: FaCarSide,
    title: "Complete Car Care",
    text: "From paint protection and coatings to detailing, interior care and styling, you can find multiple solutions under one roof.",
  },
  {
    Icon: FaSearchPlus,
    title: "Attention to Detail",
    text: "We focus on proper preparation, careful workmanship and a thorough final inspection.",
  },
  {
    Icon: FaCouch,
    title: "Interior & Exterior Solutions",
    text: "Maintain both the appearance and comfort of your vehicle with dedicated interior and exterior services.",
  },
  {
    Icon: FaUser,
    title: "Customer-Focused Service",
    text: "We understand your requirements before recommending a suitable service for your vehicle.",
  },
  {
    Icon: FaAward,
    title: "Quality Car Care",
    text: "Our approach is centred around consistent workmanship, professional processes and quality-focused vehicle care.",
  },
];

export default function WhyChoose() {
  return (
    <section className="why">
      <div className="why-bg">
        <Image
          src="/images/hero-banner.png"
          alt=""
          fill
          sizes="100vw"
          className="why-bg-img"
        />
        <div className="why-overlay" />
      </div>

      <div className="why-inner">
        <header className="why-head">
          <p className="section-eyebrow eyebrow-red">
            <span className="eyebrow-line" /> WHY CHOOSE US
          </p>
          <h2 className="why-title">
            Why Choose Our{" "}
            <span className="why-title-red">3M Car Care Studio</span>?
          </h2>
          <p className="why-lede">
            Choosing the right car care studio matters when you are investing in vehicle protection and appearance. We combine professional processes, trained technicians and attention to detail to deliver dependable car care solutions.
          </p>
        </header>

        <ul className="why-grid">
          {reasons.map(({ Icon, title, text }) => (
            <li key={title} className="why-item">
              <span className="why-icon" aria-hidden>
                <Icon />
              </span>
              <div>
                <h3 className="why-item-title">{title}</h3>
                <p className="why-item-text">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
