import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import "./BlogList.css";

const posts = [
  {
    slug: "prepare-car-long-weekend-road-trips-bangalore",
    category: "Detailing",
    image:
      "/images/car-detailing-services-in-bengalur-complete-interior-and-exterior-guide.png",
    title: "How to Prepare Your Car for Long Weekend Road Trips From Bangalore",
    excerpt:
      "Prepare your car for long weekend road trips from Bangalore with essential tips for detailing, paint protection, cabin care and visibility.",
  },
  {
    slug: "3m-ceramic-coating-black-cars-benefits-maintenance",
    category: "Coatings",
    image: "/images/ceramic-car-3m.png",
    title: "3M Ceramic Coating for Black Cars: Benefits and Maintenance Tips",
    excerpt:
      "Learn the benefits of 3M ceramic coating for black cars and discover maintenance tips for gloss, paint protection and easier cleaning.",
  },
  {
    slug: "sun-control-film-daily-office-commuters-bangalore",
    category: "Sun Films",
    image: "/images/sun-control-film.webp",
    title: "Sun Control Film for Daily Office Commuters in Bangalore",
    excerpt:
      "Learn how 3M Sun Control Film can help Bangalore office commuters manage cabin heat, glare and UV exposure during daily drives.",
  },
  {
    slug: "car-interior-cleaning-before-family-road-trip",
    category: "Interior Cleaning",
    image: "/images/3m-interior-germkleen-treatment-bangalore.png",
    title: "Car Interior Cleaning Before a Family Road Trip: Complete Checklist",
    excerpt:
      "Learn how to clean and prepare your car interior before a family road trip with tips for seats, carpets, mats, glass, boot and cabin care.",
  },
];

export default function BlogList() {
  return (
    <section className="blog-list">
      <div className="blog-list-inner">
        <header className="section-head">
          <p className="section-eyebrow">
            <span className="eyebrow-line" /> LATEST CAR CARE INSIGHTS{" "}
            <span className="eyebrow-line" />
          </p>
          <h2 className="section-title">Helpful Guides for Every Car Owner</h2>
          <p className="blog-list-lede">
            Explore practical tips and expert insights on car protection,
            detailing, coatings and styling to make better choices for your
            vehicle.
          </p>
        </header>

        <ul className="blog-grid">
          {posts.map((p) => (
            <li key={p.slug} className="blog-card">
              <Link href={`/blog/${p.slug}`} className="blog-card-media">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="blog-card-img"
                />
                <span className="blog-card-category">{p.category}</span>
              </Link>

              <div className="blog-card-body">
                <h3 className="blog-card-title">
                  <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                </h3>
                <p className="blog-card-excerpt">{p.excerpt}</p>
                <Link href={`/blog/${p.slug}`} className="blog-card-cta">
                  Read More <FiArrowRight />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
