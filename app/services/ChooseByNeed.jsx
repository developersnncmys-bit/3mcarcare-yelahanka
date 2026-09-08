import Link from "next/link";
import {
  FaShieldAlt,
  FaGem,
  FaSprayCan,
  FaSun,
  FaPalette,
  FaThLarge,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import "./ChooseByNeed.css";

const needs = [
  {
    Icon: FaShieldAlt,
    need: "Protect My Car's Paint",
    service: "3M Paint Protection Film",
    text: "Choose PPF when protection against stone chips, minor scratches and everyday road exposure is your priority.",
    slug: "paint-protection-film",
  },
  {
    Icon: FaGem,
    need: "Make My Car Look Glossy",
    service: "3M Graphene & 3M Ceramic Coating",
    text: "Explore graphene and ceramic coatings when you want enhanced gloss and a premium exterior finish.",
    slug: "ceramic-coating",
  },
  {
    Icon: FaSprayCan,
    need: "Refresh My Car",
    service: "3M Car Detailing",
    text: "Choose professional car detailing when your vehicle needs focused interior and exterior cleaning and care.",
    slug: "car-detailing",
  },
  {
    Icon: FaSun,
    need: "Improve Cabin Comfort",
    service: "3M Sun Control Film",
    text: "Choose professionally installed sun control film for car windows when heat and UV exposure are concerns.",
    slug: "sun-control-film",
  },
  {
    Icon: FaPalette,
    need: "Change My Car's Look",
    service: "3M Car Wraps",
    text: "Explore automotive wrap options to personalise your vehicle with different colours, textures and finishes.",
    slug: "car-wraps",
  },
  {
    Icon: FaThLarge,
    need: "Protect My Car Interior",
    service: "3M Car Mats",
    text: "Choose 3M Nomad Mats for practical floor protection and easier everyday cabin maintenance.",
    slug: "car-mats",
  },
];

export default function ChooseByNeed() {
  return (
    <section className="need">
      <div className="need-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> CHOOSE BY YOUR NEED{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Not Sure What Your Car Needs?</h2>
          <p className="need-lede">
            YYou don't need to know the name of every treatment before visiting us.
          </p>
          <p className="need-lede">Professional 3M Car Care Services in HSR Layout makes it easier to start with your requirement and explore suitable options with our team.</p>
        </header>

        <ul className="need-grid">
          {needs.map(({ Icon, need, service, text, slug }) => (
            <li key={need} className="need-card">
              <span className="need-icon" aria-hidden>
                <Icon />
              </span>
              <p className="need-question">{need}</p>
              <h3 className="need-service">{service}</h3>
              <p className="need-text">{text}</p>
            </li>
          ))}
        </ul>

        <div className="need-cta">
          <Link href="#find-care" className="btn btn-primary">
            HELP ME CHOOSE <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
