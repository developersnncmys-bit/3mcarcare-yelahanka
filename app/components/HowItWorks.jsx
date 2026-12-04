import {
  FiClipboard,
  FiTruck,
  FiCalendar,
  FiAward,
  FiArrowRight,
} from "react-icons/fi";
import "./HowItWorks.css";

const steps = [
  {
    n: "01",
    tag: "Select",
    icon: <FiClipboard />,
    title: "Choose Your Service",
    text: "Browse our 3M services and pick what best fits your vehicle.",
  },
  {
    n: "02",
    tag: "Details",
    icon: <FiTruck />,
    title: "Share Vehicle Details",
    text: "Tell us your make, model and any specifics about your car.",
  },
  {
    n: "03",
    tag: "Booking",
    icon: <FiCalendar />,
    title: "Book Your Slot",
    text: "Pick a convenient date and we confirm your appointment.",
  },
  {
    n: "04",
    tag: "Care",
    icon: <FiAward />,
    title: "Get Professional Care",
    text: "Drop your vehicle at our Yelahanka studio — we handle the rest.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how">
      <div className="how-inner">
        <header className="how-head">
          <p className="section-eyebrow eyebrow-red how-eyebrow">
            <span className="eyebrow-line" /> HOW IT WORKS
          </p>
          <h2 className="how-title">
            Booking is simple.{" "}
            <span className="how-title-accent">Four steps.</span>
          </h2>
          <p className="how-sub">
            Professional car care doesn&apos;t have to be complicated — four
            quick steps and you&apos;re done.
          </p>
        </header>

        <ol className="how-flow">
          {steps.map((s, i) => (
            <li key={s.n} className="how-card" style={{ "--i": i }}>
              <div className="how-card-top">
                <span className="how-card-icon">{s.icon}</span>
                <span className="how-card-num">{s.n}</span>
              </div>

              <div className="how-card-body">
                <span className="how-card-tag">{s.tag}</span>
                <h3 className="how-card-title">{s.title}</h3>
                <p className="how-card-text">{s.text}</p>
              </div>

              <span className="how-card-corner" aria-hidden="true" />

              {i < steps.length - 1 && (
                <span className="how-arrow" aria-hidden="true">
                  <FiArrowRight />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
