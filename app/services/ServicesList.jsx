import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import "./ServicesList.css";

const services = [
  {
    slug: "paint-protection-film",
    category: "Protection",
    title: "3M Paint Protection Film",
    tagline: "Protect Your Car's Paint",
    image: "/images/paint-protection-film.png",
    body: "Keep your vehicle's painted surfaces better protected from everyday road exposure with 3M paint protection film. Professionally applied PPF creates a protective layer over the vehicle's painted surface, helping reduce the impact of minor scratches, stone chips and road debris while maintaining the original appearance of your car.",
    features: ["Scratch resistant", "Stone-chip barrier", "Preserves paint finish"],
  },
  {
    slug: "graphene-coating",
    category: "Coating",
    title: "3M Graphene Shield Coating",
    tagline: "Bring Out a Deeper, Refined Finish",
    image: "/images/graphene-coating-in-kanakapura-road-a-complete-car-care-guide.webp",
    body: "Give your vehicle's exterior a smooth, premium appearance with 3M Graphene Shield Coating. Designed for car owners who value gloss and easier exterior maintenance, graphene coating for cars enhances the painted surface and helps your vehicle retain a polished, well-maintained finish.",
    features: ["Deeper gloss", "Easier maintenance", "Long-lasting finish"],
  },
  {
    slug: "ceramic-coating",
    category: "Coating",
    title: "3M Ceramic Coating",
    tagline: "Make the Gloss Last Longer",
    image: "/images/ceramic-car-3m.png",
    body: "Enhance your vehicle's painted surfaces with professionally applied 3M ceramic coating. Our 3M ceramic coating for cars provides a premium glossy finish and additional surface protection while making routine exterior maintenance more convenient.",
    features: ["Premium gloss", "Surface protection", "Hydrophobic finish"],
  },
  {
    slug: "sun-control-film",
    category: "Comfort",
    title: "3M Sun Control Film",
    tagline: "Make Every Drive More Comfortable",
    image: "/images/sun-control-film.webp",
    body: "Improve cabin comfort with professionally installed 3M sun control film for car applications. Our solutions are designed to help manage heat entering through vehicle windows while maintaining a clean appearance. Explore premium sun films suited to your vehicle and everyday driving requirements.",
    features: ["Heat rejection", "UV protection", "Cleaner appearance"],
  },
  {
    slug: "rodent-repellent-treatment",
    category: "Treatment",
    title: "3M Rodent Repellent Treatment",
    tagline: "Keep Rodents Away from Your Car",
    image: "/images/ceramic-car-3m.png",
    body: "Protect your vehicle from potential rodent-related damage with professional 3M Rodent Repellent Treatment. It is a useful preventive solution, particularly for vehicles regularly parked for extended periods, helping deter rodents from nesting or chewing on wiring and cabin components.",
    features: ["Preventive protection", "Safe application", "Ideal for parked vehicles"],
  },
  {
    slug: "car-detailing",
    category: "Detailing",
    title: "3M Car Detailing",
    tagline: "Bring Back the Fresh-Car Feel",
    image: "/images/car-detailing-in-nagasandra-complete-interior-and-exterior-guide.webp",
    body: "Daily use can leave behind dust, stains, grime and signs of wear both inside and outside your vehicle. Professional 3M car detailing gives focused attention to your car's interior and exterior surfaces. Our auto interior cleaning and 3M car care interior cleaning solutions help refresh frequently used cabin areas and restore a cleaner, better-maintained feel.",
    features: ["Interior refresh", "Exterior clean-up", "Showroom finish"],
  },
  {
    slug: "car-interior-cleaning",
    category: "Cleaning",
    title: "3M Car Interior Cleaning",
    tagline: "Refresh the Cabin You Sit In Every Day",
    image: "/images/car-detailing-in-nagasandra-complete-interior-and-exterior-guide.webp",
    body: "Refresh your cabin with professional 3M Car Interior Cleaning. We focus on cleaning interior surfaces, removing accumulated dirt and improving the overall cleanliness and appearance of your car's interior — seats, dashboard, panels, roof lining and floor carpet.",
    features: ["Deep cabin clean", "Surface-specific care", "Odour management"],
  },
  {
    slug: "anti-corrosion",
    category: "Protection",
    title: "3M Anti-Corrosion Treatment",
    tagline: "Protect the Areas You Don't Always See",
    image: "/images/anti-corrosion.webp",
    body: "Your vehicle's underbody regularly encounters water, mud, moisture and challenging road conditions. 3M anti-corrosion treatment provides additional protection for vulnerable areas of the vehicle. Professional anti-rust coating for cars helps protect underbody surfaces where everyday cleaning and maintenance may not be enough.",
    features: ["Underbody care", "Rust protection", "Moisture barrier"],
  },
  {
    slug: "car-wraps",
    category: "Styling",
    title: "3M Car Wraps",
    tagline: "Give Your Car a New Personality",
    image: "/images/3m-car-wraps-custom-styles-bangalore.png",
    body: "Transform the appearance of your vehicle without settling for the ordinary. 3M car wraps provide styling possibilities for car owners looking for a distinctive exterior. Choose an automotive wrap that complements your style and explore different colours, textures and matte and glossy finishes for a personalised look.",
    features: ["Matte finishes", "Glossy finishes", "Colour choices"],
  },
  {
    slug: "car-mats",
    category: "Interior",
    title: "3M Car Mats",
    tagline: "Everyday Protection for Your Interior",
    image: "/images/mats-car.png",
    body: "Dust, mud and everyday dirt often enter your car through footwear. 3M Nomad Mats help trap dirt and debris before it spreads across your vehicle flooring. Designed for practical everyday protection, they help keep the cabin cleaner while complementing a well-maintained interior.",
    features: ["Traps dirt", "Easy to clean", "Custom-fit range"],
  },
];

export default function ServicesList() {
  return (
    <section className="services-list">
      <div className="services-list-inner">
        <header className="services-list-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> OUR 10 CAR CARE SERVICES{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Complete 3M Car Care in HSR Layout</h2>
        </header>

        {services.map(({ slug, category, title, tagline, image, body, features }, i) => (
          <article
            key={slug}
            className={`svc-row ${i % 2 === 1 ? "reverse" : ""}`}
            id={slug}
          >
            <div className="svc-copy">
              <span className="svc-accent-bar" aria-hidden />

              <p className="svc-tagline">{tagline}</p>
              <h3 className="svc-title">{title}</h3>
              <p className="svc-body">{body}</p>

              {features && features.length > 0 && (
                <ul className="svc-features">
                  {features.map((f) => (
                    <li key={f} className="svc-feature">
                      <FiArrowRight className="svc-feature-icon" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              <Link href={`/services/${slug}`} className="svc-know-more">
                KNOW MORE <FiArrowRight />
              </Link>
            </div>

            <div className="svc-media">
              <div className="svc-media-frame">
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="svc-img"
                />
                <span className="svc-media-category">{category}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
