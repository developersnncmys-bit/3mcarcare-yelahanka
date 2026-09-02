import Faq from "../components/Faq";
import BlogHero from "./BlogHero";
import BlogList from "./BlogList";
import BlogCta from "./BlogCta";

export const metadata = {
  title: "Car Care Tips, Guides & Expert Insights | 3M Car Care Studio",
  description:
    "Explore car care tips on PPF, ceramic coating, detailing, car wraps and vehicle maintenance from 3M Car Care Studio in Bangalore.",
  alternates: {
    canonical: "https://www.3mcarcarestudio.com/blog",
  },
};

const blogFaqs = [
  {
    q: "Which car care service is best for a new car?",
    a: "It depends on your priorities. PPF, coatings and detailing provide different types of protection and care for a new vehicle.",
  },
  {
    q: "Is paint protection film worth it?",
    a: "Paint protection film is a popular choice for protecting painted surfaces against stone chips, minor scratches and everyday road exposure.",
  },
  {
    q: "Ceramic or graphene coating — which should I choose?",
    a: "Both help enhance your car's finish. The right option depends on your vehicle, usage and the type of finish you prefer.",
  },
  {
    q: "How often should I detail my car?",
    a: "Detailing frequency depends on your driving habits, parking conditions, vehicle usage and how regularly the car is maintained.",
  },
  {
    q: "What topics does your car care blog cover?",
    a: "Our guides cover PPF, coatings, 3M car detailing, sun films, car wraps, interior care and practical vehicle maintenance tips.",
  },
];

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogList />
      <Faq
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="Frequently Asked Questions"
        items={blogFaqs}
      />
      <BlogCta />
    </>
  );
}
