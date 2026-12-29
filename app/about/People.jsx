import Image from "next/image";
import "./People.css";

const traits = [
  "Trained in 3M product application",
  "Careful vehicle handling throughout",
  "Thorough surface preparation",
  "Process-driven professional application",
  "Transparent customer communication",
  "Final quality inspection before handover"
];

export default function People() {
  return (
    <section className="people">
      <div className="people-inner">
        <div className="people-copy">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> PEOPLE BEHIND THE CARE
          </p>
          <h2 className="section-title people-title">
            Skilled Hands.{" "}
            <span className="people-title-accent">Thoughtful Care.</span>
          </h2>

          <div className="people-body">
            <p>
              Our team is trained in the proper application of 3M's certified product range — covering Paint Protection Film, Ceramic and Graphene Coatings, Sun Films, Interior treatments and more.
            </p>
            <p>
              Every technician at our Yelahanka studio follows a process-driven approach rooted in 3M's global standards — consistent preparation, skilled application and careful finishing on every job.
            </p>
          </div>

          <p className="people-traits-heading">
            <span className="eyebrow-line" /> OUR TEAM APPROACH
          </p>
          <ul className="people-traits">
            {traits.map((t) => (
              <li key={t}>
                <span className="people-check" aria-hidden>
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>

          <p className="people-note">
            At 3M Car Care Studio Yelahanka, we take the time to do every service properly — because the quality of the result matters more than the speed of the process.
          </p>
        </div>

        <div className="people-media">
          <Image
            src="/images/graphene-coating-in-kanakapura-road-a-complete-car-care-guide.webp"
            alt="3M Car Care Studio technicians at work"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className="people-img"
          />
        </div>
      </div>
    </section>
  );
}
