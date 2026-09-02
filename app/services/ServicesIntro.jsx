import "./ServicesIntro.css";

export default function ServicesIntro() {
  return (
    <section className="services-intro">
      <div className="services-intro-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> EXPLORE OUR SERVICES{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">
            Professional Car Care Solutions for Every Need
          </h2>
        </header>

        <div className="services-intro-body">
          <p>
            Your car deserves more than routine cleaning. Our range of{" "}
            <strong>3M Car Care Services</strong> brings together protection,
            detailing, comfort and styling solutions to help maintain the
            areas of your vehicle that matter most.
          </p>
          <p>
            Whether you have a new car you want to protect or an everyday
            vehicle that needs professional attention, choose from solutions
            designed around your car and your priorities.
          </p>
        </div>
      </div>
    </section>
  );
}
