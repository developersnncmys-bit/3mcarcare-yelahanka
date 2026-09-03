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
    text: "Choose 3M paint protection film when protecting painted surfaces from stone chips, minor scratches and everyday road exposure is your priority.",
    slug: "paint-protection-film",
  },
  {
    Icon: FaGem,
    need: "Make My Car Look Glossy",
    service: "3M Graphene & Ceramic Coating",
    text: "Explore 3M Graphene Shield Coating and 3M ceramic coating when you want to enhance your vehicle's gloss and maintain a premium exterior finish.",
    slug: "ceramic-coating",
  },
  {
    Icon: FaSprayCan,
    need: "Refresh My Car",
    service: "3M Car Detailing",
    text: "Choose 3M car detailing for professional interior and exterior attention that helps bring back a cleaner, fresher and well-maintained appearance.",
    slug: "car-detailing",
  },
  {
    Icon: FaSun,
    need: "Improve Cabin Comfort",
    service: "3M Sun Control Film",
    text: "Professionally applied 3M sun control film for car and premium sun films help improve comfort during everyday drives.",
    slug: "sun-control-film",
  },
  {
    Icon: FaPalette,
    need: "Change My Car's Look",
    service: "3M Car Wraps",
    text: "Choose 3M car wraps and an automotive wrap solution to personalise your vehicle with distinctive colours and matte and glossy finish options.",
    slug: "car-wraps",
  },
  {
    Icon: FaThLarge,
    need: "Protect My Car Interior",
    service: "3M Car Mats",
    text: "Choose 3M Nomad Mats for practical everyday floor protection that helps manage dirt and debris inside your vehicle.",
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
            You don&rsquo;t need to know the name of every treatment before
            visiting us. Start with what you want to achieve — our team will
            help you explore suitable 3M Car Care Services.
          </p>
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
