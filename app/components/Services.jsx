import Link from "next/link";
import {
  FaShieldAlt,
  FaSun,
  FaAtom,
  FaGem,
  FaSprayCan,
  FaOilCan,
  FaPalette,
  FaThLarge,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import "./Services.css";

const services = [
  {
    Icon: FaShieldAlt,
    title: "3M Paint Protection Film",
    slug: "paint-protection-film",
    text: "Preserve your vehicle's painted surfaces with 3M Paint Protection Film, an added layer against everyday scratches, stone chips and road debris.",
  },
  {
    Icon: FaSun,
    title: "3M Sun Control Film",
    slug: "sun-control-film",
    text: "Improve driving comfort with 3M Sun Control Film. Enhance cabin comfort while maintaining a clean, premium appearance.",
  },
  {
    Icon: FaAtom,
    title: "3M Graphene Coating",
    slug: "graphene-coating",
    text: "Give your vehicle a refined finish. Our graphene coating enhances gloss and makes maintaining your exterior easier.",
  },
  {
    Icon: FaGem,
    title: "3M Ceramic Coating",
    slug: "ceramic-coating",
    text: "Professionally applied ceramic coating provides a premium finish and helps maintain painted surfaces with easier routine care.",
  },
  {
    Icon: FaSprayCan,
    title: "3M Car Detailing",
    slug: "car-detailing",
    text: "Restore the fresh, well-maintained appearance of your vehicle exterior surfaces, interiors and the often-overlooked details.",
  },
  {
    Icon: FaOilCan,
    title: "3M Anti-Corrosion Treatment",
    slug: "anti-corrosion",
    text: "Professional anti-rust coating for cars provides additional protection to areas exposed to moisture, dirt and challenging road conditions.",
  },
  {
    Icon: FaPalette,
    title: "3M Car Wraps",
    slug: "car-wraps",
    text: "Transform or personalise your vehicle with professionally installed 3M car wraps matte, glossy and specialty finishes.",
  },
  {
    Icon: FaThLarge,
    title: "3M Car Mats",
    slug: "car-mats",
    text: "Keep your flooring cleaner and better protected with 3M Nomad Mats practical everyday use, traps dirt and debris.",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> OUR CAR CARE SERVICES{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">
            Everything Your Car Needs, Under One Roof
          </h2>
        </header>

        <ul className="service-grid">
          {services.map(({ Icon, title, text, slug }) => (
            <li key={slug} className="service-item">
              <span className="service-icon" aria-hidden>
                <Icon />
              </span>
              <h3 className="service-title">{title}</h3>
              <p className="service-text">{text}</p>
              {/* <Link href={`/services/${slug}`} className="service-link">
                Know More <FiArrowRight />
              </Link> */}
            </li>
          ))}
        </ul>

        <div className="services-cta">
          <Link href="/services" className="btn btn-outline">
            VIEW ALL SERVICES <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
