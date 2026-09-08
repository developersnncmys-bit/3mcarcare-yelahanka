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
    text: "We inspect the vehicle and prepare the required surfaces before beginning the service.",
  },
  {
    Icon: FaTools,
    title: "Professional Application",
    text: "Our team follows proper application methods to achieve a clean and consistent finish.",
  },
  {
    Icon: FaSearchPlus,
    title: "Detail-Focused Work",
    text: "We pay attention to small details that can make a noticeable difference to the final result.",
  },
  {
    Icon: FaComments,
    title: "Clear Communication",
    text: "We explain the recommended service, process and care requirements before starting the work.",
  },
  {
    Icon: FaCheckDouble,
    title: "Final Quality Check",
    text: "Every vehicle is checked after completion before it is handed back to the customer.",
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
            At Best 3M Car Care Studio in HSR Layout, quality starts before the actual treatment.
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
