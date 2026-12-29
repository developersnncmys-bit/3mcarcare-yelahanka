import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import { FaFlask, FaMapMarkerAlt, FaCarAlt, FaShieldAlt } from "react-icons/fa";
import "./WhoWeAre.css";

const highlights = [
  { Icon: FaFlask,       label: "10+ Years of 3M Innovation" },
  { Icon: FaMapMarkerAlt, label: "Certified Studio in Yelahanka" },
  { Icon: FaCarAlt,      label: "All Car Brands Covered" },
  { Icon: FaShieldAlt,   label: "Genuine 3M Products Only" },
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
            <span className="who-media-badge-value">10+</span>
            <span className="who-media-badge-label">Years of Expertise</span>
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
              Located in Yelahanka, Bangalore, 3M Car Care Studio is your trusted destination for professional car care - backed by over 100 years of 3M innovation and equipped with the latest tools and techniques.
            </p>
            <p>
              Whether you want to protect your car&rsquo;s paint, preserve its interior or give it a showroom finish, our comprehensive range of services - from high-pressure wash and expert detailing to ceramic coating and Paint Protection Film - keeps your car looking new for years to come.
            </p>
            <p>
              Every service at our Yelahanka studio is performed using genuine 3M certified products, applied by trained professionals who follow 3M&rsquo;s global standards - so the result you see is always consistent, reliable and long-lasting.
            </p>
          </div>

          <ul className="who-highlights">
            {highlights.map(({ Icon, label }) => (
              <li key={label} className="who-highlight-item">
                <span className="who-highlight-icon" aria-hidden>
                  <Icon />
                </span>
                <span className="who-highlight-label">{label}</span>
              </li>
            ))}
          </ul>

          <Link href="/services" className="btn btn-outline">
            EXPLORE OUR SERVICES <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
