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
  FaBug,
  FaBroom,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import "./Services.css";

const services = [
  {
    Icon: FaShieldAlt,
    title: "3M Paint Protection Film",
    slug: "paint-protection-film",
    text: "Protect your vehicle's paint from everyday road conditions with professional 3M Paint Protection Film. It helps protect vulnerable painted surfaces from minor scratches, stone chips and other common road-related damage.",
  },
  {
    Icon: FaAtom,
    title: "3M Graphene Shield Coating",
    slug: "graphene-coating",
    text: "Enhance your vehicle's finish with 3M Graphene Shield Coating. It provides a glossy appearance and helps make the exterior easier to maintain while adding an additional layer of protection.",
  },
  {
    Icon: FaGem,
    title: "3M Ceramic Coating",
    slug: "ceramic-coating",
    text: "Give your vehicle a long-lasting glossy finish with professional 3M Ceramic Coating. The coating helps protect the paint from environmental contaminants and makes regular cleaning easier.",
  },
  {
    Icon: FaSun,
    title: "3M Sun Control Film",
    slug: "sun-control-film",
    text: "Improve cabin comfort with 3M Sun Control Film. It helps reduce heat and glare while providing a more comfortable driving experience and supporting protection from harmful UV exposure.",
  },
  {
    Icon: FaBug,
    title: "3M Rodent Repellent Treatment",
    slug: "rodent-repellent-treatment",
    text: "Protect your vehicle from potential rodent-related damage with professional 3M Rodent Repellent Treatment. It is a useful preventive solution, particularly for vehicles regularly parked for extended periods.",
  },
  {
    Icon: FaSprayCan,
    title: "3M Car Detailing",
    slug: "car-detailing",
    text: "Restore your vehicle's appearance with professional car detailing. Our detailing process focuses on cleaning, maintaining and enhancing both the exterior and overall appearance of your vehicle.",
  },
  {
    Icon: FaBroom,
    title: "3M Car Interior Cleaning",
    slug: "car-interior-cleaning",
    text: "Refresh your cabin with professional interior cleaning. We focus on cleaning interior surfaces, removing accumulated dirt and improving the overall cleanliness and appearance of your car's interior.",
  },
  {
    Icon: FaOilCan,
    title: "3M Anti-Corrosion Treatment",
    slug: "anti-corrosion",
    text: "Help protect important vehicle components from corrosion with professional anti-corrosion treatment. It is especially useful for vehicles exposed to moisture, road conditions and demanding driving environments.",
  },
  {
    Icon: FaPalette,
    title: "3M Car Wraps",
    slug: "car-wraps",
    text: "Transform your vehicle's appearance with professionally installed 3M Car Wraps. Choose a new look while adding an additional protective layer to selected exterior surfaces.",
  },
  {
    Icon: FaThLarge,
    title: "3M Car Mats",
    slug: "car-mats",
    text: "Upgrade your vehicle's interior protection with quality 3M Car Mats. Designed for everyday use, they help protect the vehicle floor from dirt, dust, spills and regular wear.",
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
            Complete Car Care Solutions Under One Roof
          </h2>
          <p className="section-subtitle">
            At Premium 3M Car Care Studio in HSR Layout, we offer professional solutions for vehicle protection, appearance, comfort and maintenance.
          </p>
        </header>

        <ul className="service-grid">
          {services.map(({ Icon, title, text, slug }) => (
            <li key={slug} className="service-item">
              <span className="service-icon" aria-hidden>
                <Icon />
              </span>
              <h3 className="service-title">{title}</h3>
              <p className="service-text">{text}</p>
              <Link href={`/services/${slug}`} className="service-link">
                Know More <FiArrowRight />
              </Link>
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
