import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import "./BlogList.css";

const posts = [
  {
    slug: "is-paint-protection-film-worth-it",
    category: "Paint Protection",
    image: "/images/paint-protection-film.png",
    title: "Is Paint Protection Film Worth It?",
    excerpt:
      "Learn how paint protection film helps protect your car's painted surfaces from stone chips, minor scratches and everyday road exposure.",
  },
  {
    slug: "ceramic-vs-graphene-coating",
    category: "Coatings",
    image: "/images/ceramic-car-3m.png",
    title: "Ceramic vs Graphene Coating",
    excerpt:
      "Understand the difference between 3M ceramic coating and graphene coating and discover which option may suit your car and desired finish.",
  },
  {
    slug: "how-often-should-you-detail-your-car",
    category: "Detailing",
    image: "/images/car-detailing-in-nagasandra-complete-interior-and-exterior-guide.webp",
    title: "How Often Should You Detail Your Car?",
    excerpt:
      "Learn when your vehicle may need professional 3M car detailing to keep the interior and exterior clean, fresh and well maintained.",
  },
  {
    slug: "matte-or-glossy-car-wraps",
    category: "Car Wraps",
    image: "/images/3m-car-wraps-custom-styles-bangalore.png",
    title: "Matte or Glossy Car Wraps?",
    excerpt:
      "Compare matte and glossy car wrap finishes and explore different ways to personalise the appearance of your vehicle.",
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

        <div className="blog-list-cta">
          <Link href="/blog/all" className="btn btn-outline">
            VIEW ALL BLOGS <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
