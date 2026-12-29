import {
  FaClipboardCheck,
  FaTools,
  FaSearchPlus,
  FaComments,
  FaCheckDouble,
} from "react-icons/fa";
import "./Standards.css";

const standards = [
  {
    Icon: FaClipboardCheck,
    title: "Thorough Inspection",
    text: "Every vehicle is inspected before the service begins — we assess the paint condition, surface requirements and service suitability.",
  },
  {
    Icon: FaTools,
    title: "Genuine 3M Products",
    text: "We use only certified 3M products — the same globally trusted range backed by 100+ years of science and research.",
  },
  {
    Icon: FaSearchPlus,
    title: "Detail-Focused Application",
    text: "Our trained technicians follow 3M's recommended application processes to deliver a clean, consistent and long-lasting finish.",
  },
  {
    Icon: FaComments,
    title: "Transparent Communication",
    text: "We explain the service, the process and the aftercare requirements clearly before work begins — no surprises.",
  },
  {
    Icon: FaCheckDouble,
    title: "Quality Handover",
    text: "Every vehicle is thoroughly inspected after completion and handed back only when we are satisfied with the result.",
  },
];

export default function Standards() {
  return (
    <section className="standards">
      <div className="standards-inner">
        <header className="section-head">
          <p className="section-eyebrow eyebrow-red">
            <span className="eyebrow-line" /> OUR STANDARDS{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="standards-title">The Standard Behind Every Detail</h2>
          <p className="standards-lede">
            At 3M Car Care Studio Yelahanka, every job follows the same standard — backed by 3M's global processes and our team's attention to every detail.
          </p>
        </header>

        <ul className="standards-grid">
          {standards.map(({ Icon, title, text }, i) => (
            <li key={title} className="standards-item">
              <span className="standards-step">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="standards-icon" aria-hidden>
                <Icon />
              </span>
              <div>
                <h3 className="standards-item-title">{title}</h3>
                <p className="standards-item-text">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
