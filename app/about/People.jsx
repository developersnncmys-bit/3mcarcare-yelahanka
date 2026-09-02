import Image from "next/image";
import "./People.css";

const traits = [
  "Detail-oriented across every service",
  "Careful vehicle handling & preparation",
  "Clear, honest communication with customers",
  "Focused attention throughout the service",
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
              Behind every well-maintained vehicle is a team that understands the importance of preparation, application and finishing.
            </p>
            <p>
              The professionals at 3M Car Care Studio Bangalore work with a detail-oriented approach across different areas of vehicle care. Whether handling paint surfaces, interiors, coatings, sun films, car wraps or protective treatments, the focus is on carrying out each job with care.
            </p>
            <p>
              Our team also understands that customers are trusting us with something they value. That is why professional vehicle handling, clear communication and attention throughout the service experience remain an important part of how we work.
            </p>
            <p>
              It is not simply about completing a treatment. It is about making sure every car receives the attention it deserves.
            </p>
          </div>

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
