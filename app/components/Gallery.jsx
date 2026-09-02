import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import "./Gallery.css";

const shots = [
  {
    src: "/images/3m-car-wraps-custom-styles-bangalore.png",
    alt: "3M car wraps in custom styles, Bangalore",
    caption: "3M Car Wraps",
  },
  {
    src: "/images/car-detailing-in-kanakapura-road-complete-interior-and-exterior-guide.webp",
    alt: "Complete car detailing — interior & exterior, Kanakapura Road",
    caption: "Complete Detailing",
  },
  {
    src: "/images/sun-control-film-for-cars-in-bengaluru-complete-protection-guide.png",
    alt: "3M sun control film applied to a car in Bengaluru",
    caption: "3M Sun Control Film",
  },
  {
    src: "/images/3m-interior-germkleen-treatment-bangalore.png",
    alt: "3M interior GermKleen treatment, Bangalore",
    caption: "Interior GermKleen",
  },
  {
    src: "/images/car-detailing-in-nagasandra-complete-interior-and-exterior-guide.webp",
    alt: "Complete interior & exterior detailing, Nagasandra",
    caption: "Exterior Detailing",
  },
  {
    src: "/images/sun-control-film-for-cars-in-kanakapura-road-complete-protection-guide.webp",
    alt: "Sun control film for cars, Kanakapura Road",
    caption: "Sun Films & Protection",
  },
];

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> OUR WORK{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Real Cars. Real Transformations.</h2>
          <p className="gallery-lede">
            Explore completed vehicle transformations featuring detailing, coating, protection and styling work carried out at our studios.
From 3M ceramic coating and 3M graphene coating to 3M car wraps, see how professional treatment can transform the look and finish of your vehicle.
          </p>
        </header>

        <div className="gallery-grid">
          {shots.map((s) => (
            <figure key={s.src} className="gallery-tile">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(max-width: 900px) 100vw, 33vw"
                className="gallery-img"
              />
              <div className="gallery-tile-overlay" />
              <figcaption className="gallery-caption">{s.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="gallery-cta">
          <Link href="/gallery" className="btn btn-outline">
            VIEW GALLERY <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
