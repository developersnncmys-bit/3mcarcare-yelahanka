import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import { blogContent } from "./[slug]/blogContent";
import "./BlogList.css";

const posts = [
  {
    slug: "3m-rodent-repellent-in-hsr-layout",
    category: "Rodent Repellent",
    image: "/images/3m-rodent-repellent-in-hsr-layout.png",
    title:
      "3M Rodent Repellent in Yelahanka: Does It Work and How Much Does It Cost?",
    excerpt:
      "Explore 3M rodent repellent in Yelahanka, how it works, car wiring protection, treatment costs and practical ways to reduce rodent damage in Bangalore.",
  },
  {
    slug: "3m-anti-rust-coating-in-hsr-layout",
    category: "Anti-Corrosion",
    image: "/images/3m-anti-rust-coating-in-hsr-layout.png",
    title:
      "3M Anti-Rust Coating in Yelahanka: Is Underbody Protection Necessary During Monsoon?",
    excerpt:
      "Explore 3M anti rust coating in Yelahanka, its monsoon protection benefits, underbody treatment process, pricing factors and maintenance tips for your car.",
  },
  {
    slug: "ppf-vs-ceramic-coating-in-hsr-layout",
    category: "Paint Protection",
    image: "/images/ppf-vs-ceramic-coating-in-hsr-layout.png",
    title:
      "PPF vs Ceramic Coating in Yelahanka: Which Is Best for a New Car?",
    excerpt:
      "Compare PPF vs ceramic coating in Yelahanka. Explore scratch protection, gloss, durability, cost factors and the best option for your new car in Bangalore.",
  },
  {
    slug: "3m-sun-control-film-in-hsr-layout",
    category: "Sun Control Film",
    image: "/images/3m-sun-control-film-in-hsr-layout.png",
    title:
      "3M Sun Control Film in Yelahanka: Heat Reduction, Benefits and Legal Rules",
    excerpt:
      "Explore 3M sun control film in Yelahanka, heat reduction, UV protection, pricing factors and Indian car window film rules before choosing a solution.",
  },
  {
    slug: "3m-ppf-in-hsr-layout",
    category: "Paint Protection Film",
    image: "/images/3m-ppf-in-hsr-layout.png",
    title:
      "3M PPF in Yelahanka: Price, Benefits, Warranty and Is It Worth It?",
    excerpt:
      "Explore 3M PPF in Yelahanka, including pricing factors, paint protection benefits, warranty details and expert installation for your car in Bangalore.",
  },
  {
    slug: "car-rodent-repellent-treatment",
    category: "Rodent Repellent",
    image: "/images/car-rodent-repellent-treatment.png",
    title:
      "How to Protect Your Car from Rats: Rodent Repellent Treatments and Prevention Tips",
    excerpt:
      "Protect your car from rats with rodent repellent treatment, engine bay protection tips, warning signs and expert 3M car care services near Yelahanka, Bangalore.",
  },
  {
    slug: "car-detailing-in-hsr-layout",
    category: "Car Detailing",
    image: "/images/car-detailing-in-hsr-layout.png",
    title:
      "What Is Included in Professional Car Detailing in Yelahanka? Services, Time and Cost",
    excerpt:
      "Explore car detailing in Yelahanka, including interior and exterior cleaning, service inclusions, time, cost factors and expert 3M car care options in Bangalore.",
  },
  {
    slug: "ppf-cost-in-bangalore",
    category: "Paint Protection Film",
    image: "/images/ppf-cost-in-bangalore.png",
    title: "How Much Does PPF Cost in Bangalore? Full Body vs Partial PPF Explained",
    excerpt:
      "Explore PPF cost in Bangalore, compare full-body and partial PPF, understand pricing factors, and find professional 3M paint protection services at Yelahanka.",
  },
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
                {blogContent[p.slug]?.date && (
                  <p className="blog-card-date">
                    <FiCalendar aria-hidden="true" />
                    <span>{blogContent[p.slug].date}</span>
                  </p>
                )}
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
