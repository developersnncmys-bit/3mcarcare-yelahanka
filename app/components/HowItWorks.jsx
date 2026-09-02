import "./HowItWorks.css";

const steps = [
  {
    n: "01",
    title: "Select Your Service",
    text: " Choose the protection, detailing, interior care or styling service your vehicle needs.",
  },
  {
    n: "02",
    title: "Choose Your Location",
    text: "Select our Sarjapura or HSR Layout studio.",
  },
  {
    n: "03",
    title: "Book Your Slot",
    text: "Choose a convenient appointment and share your vehicle details.",
  },
  {
    n: "04",
    title: "Get Professional Car Care",
    text: "Bring your vehicle to our 3M Car Care Studio and let our team take care of the rest.",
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
          <h2 className="how-title">Booking is Simple</h2>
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
