import "./HowItWorks.css";

const steps = [
  {
    n: "01",
    title: "Select Your Service",
    text: "Choose the service that matches your vehicle's requirements.",
  },
  {
    n: "02",
    title: "Share Your Vehicle Details",
    text: "Tell us your vehicle make, model and the service you are interested in.",
  },
  {
    n: "03",
    title: "Book Your Slot",
    text: "Choose a convenient date and contact our team to confirm your appointment.",
  },
  {
    n: "04",
    title: "Get Professional Car Care",
    text: "Bring your vehicle to our studio and let our trained professionals take care of the rest.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how">
      <div className="how-inner">
        <header className="section-head how-head">
          <p className="section-eyebrow eyebrow-red">
            <span className="eyebrow-line" /> HOW IT WORKS{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="how-title">Booking Your Car Care Service Is Simple</h2>
          <p className="section-subtitle">
            Getting professional car care does not have to be complicated. Follow four simple steps to get started.
          </p>
        </header>

        <ol className="how-grid">
          {steps.map((s) => (
            <li key={s.n} className="how-step">
              <span className="how-step-num">{s.n}</span>
              <h3 className="how-step-title">{s.title}</h3>
              <p className="how-step-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
