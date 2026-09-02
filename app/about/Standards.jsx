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
    title: "Careful Preparation",
    text: "Every treatment begins with appropriate preparation. The vehicle and relevant surfaces are assessed before work begins so the selected treatment can be carried out correctly.",
  },
  {
    Icon: FaTools,
    title: "Professional Application",
    text: "Whether it is a coating, sun films, an automotive wrap or anti rust coating for cars, careful application plays an important role in achieving a clean and professional finish.",
  },
  {
    Icon: FaSearchPlus,
    title: "Detail-Focused Work",
    text: "Small details can have a big impact on the finished result. Our approach focuses on the areas that require attention rather than simply rushing through the service.",
  },
  {
    Icon: FaComments,
    title: "Clear Communication",
    text: "We believe customers should understand the care being recommended for their vehicle. Our team helps explain suitable options before proceeding with the selected service.",
  },
  {
    Icon: FaCheckDouble,
    title: "Final Quality Check",
    text: "Before handover, the completed work is reviewed so the vehicle leaves our studio with the level of finish and care expected from a professional car-care experience.",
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
            Professional results begin long before the final finish. At 3M Car Care Studio Bangalore, we follow a detail-focused approach to vehicle care, from understanding the car and preparing its surfaces to professional application and the final inspection.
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
