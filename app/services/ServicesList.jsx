import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import "./ServicesList.css";

const services = [
  {
    slug: "paint-protection-film",
    category: "Protection",
    title: "3M Paint Protection Film",
    tagline: "Protect Your Car's Paint",
    image: "/images/paint-protection-film.png",
    body: "Keep your vehicle's painted surfaces better protected from everyday road exposure with professionally applied 3M Paint Protection Film.",
    features: ["Scratch resistant", "Stone-chip barrier", "Preserves finish"],
  },
  {
    slug: "graphene-coating",
    category: "Coating",
    title: "3M Graphene Shield Coating",
    tagline: "Deeper, Refined Finish",
    image:
      "/images/graphene-coating-in-kanakapura-road-a-complete-car-care-guide.webp",
    body: "A smooth, premium appearance for car owners who value gloss and easier exterior maintenance.",
    features: ["Deeper gloss", "Easier maintenance", "Long-lasting"],
  },
  {
    slug: "ceramic-coating",
    category: "Coating",
    title: "3M Ceramic Coating",
    tagline: "Make the Gloss Last",
    image: "/images/ceramic-car-3m.png",
    body: "A premium glossy finish and additional surface protection with more convenient routine maintenance.",
    features: ["Premium gloss", "Surface protection", "Hydrophobic"],
  },
  {
    slug: "sun-control-film",
    category: "Comfort",
    title: "3M Sun Control Film",
    tagline: "Every Drive More Comfortable",
    image: "/images/sun-control-film.webp",
    body: "Manage heat entering through windows and keep a clean, professional appearance for your cabin.",
    features: ["Heat rejection", "UV protection", "Clean look"],
  },
  {
    slug: "rodent-repellent-treatment",
    category: "Treatment",
    title: "3M Rodent Repellent Treatment",
    tagline: "Keep Rodents Away",
    image: "/images/ceramic-car-3m.png",
    body: "A useful preventive solution for vehicles regularly parked for extended periods, helping deter nesting.",
    features: ["Preventive", "Safe", "Ideal for parked cars"],
  },
  {
    slug: "car-detailing",
    category: "Detailing",
    title: "3M Car Detailing",
    tagline: "Fresh-Car Feel, Restored",
    image:
      "/images/car-detailing-in-nagasandra-complete-interior-and-exterior-guide.webp",
    body: "Focused attention to interior and exterior surfaces — refresh frequently used cabin areas and finishes.",
    features: ["Interior refresh", "Exterior clean-up", "Showroom finish"],
  },
  {
    slug: "car-interior-cleaning",
    category: "Cleaning",
    title: "3M Car Interior Cleaning",
    tagline: "Refresh the Cabin",
    image:
      "/images/car-detailing-in-nagasandra-complete-interior-and-exterior-guide.webp",
    body: "Deep cleaning of seats, dashboard, panels, roof lining and carpet for a cleaner, more comfortable cabin.",
    features: ["Deep cabin clean", "Surface-specific", "Odour management"],
  },
  {
    slug: "anti-corrosion",
    category: "Protection",
    title: "3M Anti-Corrosion Treatment",
    tagline: "Protect What You Don't See",
    image: "/images/anti-corrosion.webp",
    body: "Additional protection for underbody surfaces that regularly face water, mud and moisture.",
    features: ["Underbody care", "Rust protection", "Moisture barrier"],
  },
  {
    slug: "car-wraps",
    category: "Styling",
    title: "3M Car Wraps",
    tagline: "A New Personality",
    image: "/images/3m-car-wraps-custom-styles-bangalore.png",
    body: "Explore colours, textures, matte and glossy finishes for a personalised exterior look.",
    features: ["Matte finishes", "Glossy finishes", "Colour choices"],
  },
  {
    slug: "car-mats",
    category: "Interior",
    title: "3M Car Mats",
    tagline: "Everyday Interior Protection",
    image: "/images/mats-car.png",
    body: "3M Nomad Mats trap dirt and debris before it spreads, keeping your cabin cleaner day to day.",
    features: ["Traps dirt", "Easy to clean", "Custom-fit range"],
  },
];

export default function ServicesList() {
  return (
    <section className="svl">
      <div className="svl-inner">
        <header className="svl-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> OUR 10 CAR CARE SERVICES{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="svl-title">
            Complete 3M Car Care in{" "}
            <span className="svl-title-accent">Yelahanka</span>
          </h2>
          <p className="svl-lede">
            Ten focused services across protection, coating, detailing, comfort
            and styling — pick what fits your vehicle best.
          </p>
        </header>

        <ul className="svl-grid">
          {services.map((s, i) => (
            <li key={s.slug} className="svl-card" id={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="svl-card-link"
                aria-label={s.title}
              >
                <div className="svl-card-media">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    className="svl-card-img"
                  />
                  <span className="svl-card-category">{s.category}</span>
                  <span className="svl-card-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="svl-card-body">
                  <p className="svl-card-tagline">{s.tagline}</p>
                  <h3 className="svl-card-title">{s.title}</h3>
                  <p className="svl-card-text">{s.body}</p>

                  <ul className="svl-card-features">
                    {s.features.map((f) => (
                      <li key={f}>
                        <FiCheck aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <span className="svl-card-cta">
                    Know More <FiArrowRight />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
