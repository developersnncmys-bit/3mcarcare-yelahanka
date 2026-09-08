import Image from "next/image";
import "./People.css";

const traits = [
  "Detail-focused workmanship",
  "Careful vehicle handling",
  "Proper surface preparation",
  "Professional application",
  "Clear customer communication",
  "Final quality inspection"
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
              Good results depend on proper preparation, skilled application and careful finishing.
            </p>
            <p>
              Our team handles paint protection, coatings, detailing, interiors, sun control films, vehicle styling and protective treatments with attention to detail.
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
            At Best 3M Car Care Studio in HSR Layout, we focus on completing every service with care rather than rushing through the process.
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
