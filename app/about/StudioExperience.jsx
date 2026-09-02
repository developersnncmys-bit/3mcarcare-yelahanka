import Image from "next/image";
import "./StudioExperience.css";

const highlights = [
  {
    tag: "Dedicated Work Areas",
    text: "Our Sarjapura and HSR Layout studios are designed to support organised vehicle care, professional application and detail-focused workmanship. Dedicated work areas allow different treatments to be carried out with the attention they require.",
  },
  {
    tag: "Protection & Coatings",
    text: "From exterior protection and coatings to interiors and styling, the environment plays an important role in the overall experience. Customers can explore solutions ranging from 3M sun control film for car and sun control film for car to 3M car wraps, 3M Nomad Mats and other vehicle-care options.",
  },
  {
    tag: "Styling & Finishes",
    text: "For styling requirements, customers can also explore wrap options and finishes, including matte & glossy choices. For everyday interior protection, 3M Nomad Mats provide a practical addition to a professionally maintained cabin.",
  },
  {
    tag: "Everyday Interior Care",
    text: "3M Nomad Mats and interior treatments that add to a professionally maintained cabin.",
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
            A professional car-care experience should inspire confidence from the moment you arrive.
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
