import Image from "next/image";
import "./StudioExperience.css";

const highlights = [
  {
    tag: "Dedicated Work Areas",
    text: "Each service is handled with appropriate preparation and attention to the vehicle's condition.",
  },
  {
    tag: "Protection & Coatings",
    text: "Protect and enhance your vehicle with 3M Paint Protection Film, 3M Graphene Coating, 3M Ceramic Coating and 3M Sun Control Film.",
  },
  {
    tag: "Interior & Vehicle Care",
    text: "Maintain your cabin and vehicle with 3M Car Detailing, 3M Car Interior Cleaning, 3M Rodent Repellent Treatment and 3M Car Mats.",
  },
  {
    tag: "Styling & Protection",
    text: "Personalise your vehicle with 3M Car Wraps while supporting long-term vehicle protection with 3M Anti-Corrosion Treatment.",
  },
];

export default function StudioExperience() {
  return (
    <section className="studio-exp">
      <div className="studio-exp-inner">
        <div className="studio-exp-media">
          <Image
            src="/images/car-detailing-services-in-bengalur-complete-interior-and-exterior-guide.png"
            alt="Inside the 3M Car Care Studio workspace"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className="studio-exp-img"
          />
        </div>

        <div className="studio-exp-copy">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> THE STUDIO EXPERIENCE
          </p>
          <h2 className="section-title studio-exp-title">
            Where <span className="studio-exp-title-accent">Professional</span>{" "}
            Car Care Happens
          </h2>

          <p className="studio-exp-lede">
           Our HSR Layout studio provides an organised environment for professional vehicle care.
          </p>
          

          <ul className="studio-exp-list">
            {highlights.map((h) => (
              <li key={h.tag} className="studio-exp-item">
                <span className="studio-exp-tag">{h.tag}</span>
                <p>{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
