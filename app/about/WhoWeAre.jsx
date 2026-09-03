import Link from "next/link";
import Image from "next/image";
import { FiArrowRight } from "react-icons/fi";
import "./WhoWeAre.css";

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
              Every car has its own story, from the excitement of bringing home a new vehicle to the countless everyday journeys that follow. Our role is to help you keep it protected, comfortable and looking its best along the way.
            </p>
            <p>
              At 3M Car Care Studio Bangalore, our approach combines professional application, careful workmanship and attention to the details that make a visible difference.
            </p>
            <p>
              Our expertise covers complete vehicle care, including 3M paint protection film, paint protection film, 3M Graphene Shield Coating, graphene coating for cars, 3M ceramic coating, 3M ceramic coating for cars and professional 3M car detailing.
            </p>
            <p>
              We also provide solutions for interiors, windows, underbody protection and vehicle styling, allowing car owners to find the right care based on their vehicle, usage and expectations.
            </p>
            <p>
              Whether you visit our Sarjapura or HSR Layout studio, our focus remains simple: Understand what your car needs and provide professional care with a quality-focused approach.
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
