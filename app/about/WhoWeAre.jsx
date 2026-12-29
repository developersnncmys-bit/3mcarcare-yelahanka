import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import "./WhoWeAre.css";

const whoServices = [
  { label: "3M Paint Protection Film", slug: "paint-protection-film" },
  { label: "3M Graphene Coating", slug: "graphene-coating" },
  { label: "3M Ceramic Coating", slug: "ceramic-coating" },
  { label: "3M Sun Control Film", slug: "sun-control-film" },
  { label: "3M Rodent Repellent Treatment", slug: "rodent-repellent-treatment" },
  { label: "3M Car Detailing", slug: "car-detailing" },
  { label: "3M Car Interior Cleaning", slug: "car-interior-cleaning" },
  { label: "3M Anti-Corrosion Treatment", slug: "anti-corrosion" },
  { label: "3M Car Wraps", slug: "car-wraps" },
  { label: "3M Car Mats", slug: "car-mats" },
];

export default function WhoWeAre() {
  return (
    <section className="who">
      <div className="who-inner">
        <div className="who-media">
          <Image
            src="/images/blog-details-img-1.jpg"
            alt="3M Car Care Studio team at work"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className="who-img"
          />
          <div className="who-media-badge">
            <span className="who-media-badge-value">2</span>
            <span className="who-media-badge-label">
              Studios in Bangalore
            </span>
          </div>
        </div>

        <div className="who-copy">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> WHO WE ARE
          </p>
          <h2 className="section-title who-title">
            More Than Car Care.{" "}
            <span className="who-title-accent">It&rsquo;s Care for What You Drive.</span>
          </h2>

          <div className="who-body">
            <p>
              We are a certified 3M Car Care Studio in Yelahanka — operating with the full backing of 3M's trusted product range and over 100 years of global automotive innovation and excellence.
            </p>
            <p>
              From daily drivers to premium cars, every vehicle that enters our studio is handled with the same standard — thorough inspection, genuine 3M products and professional finishing.
            </p>
          </div>

          <div className="who-services">
            <p className="who-services-eyebrow">
              <span className="eyebrow-line" /> OUR CAR CARE SERVICES
            </p>
            <ul className="who-services-list">
              {whoServices.map(({ label, slug }) => (
                <li key={slug}>
                  <Link href={`/services/${slug}`}>
                    <FiCheck aria-hidden /> {label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="who-services-note">
              Backed by 3M's science-driven product portfolio, we serve all major car brands with certified protection, coating and care services in Yelahanka, Bangalore.
            </p>
          </div>

          <Link href="/services" className="btn btn-outline">
            EXPLORE OUR SERVICES <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
