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
    q: "What are the most important car care tips for everyday driving?",
    a: "Regular cleaning, checking tyres and fluids, maintaining the interior and protecting exterior surfaces can help keep your vehicle in good condition. Professional detailing and protection services can provide additional care.",
  },
  {
    q: "Is 3M Paint Protection Film useful for daily-driven cars?",
    a: "Yes. 3M Paint Protection Film can help protect selected painted surfaces from everyday road debris, minor scratches and stone-chip exposure.",
  },
  {
    q: "What is the difference between 3M Ceramic Coating and 3M Graphene Coating?",
    a: "Both are surface coating solutions designed to enhance the vehicle's finish and simplify maintenance. The appropriate option depends on your vehicle, usage and preferred finish.",
  },
  {
    q: "How often should I get my car detailed?",
    a: "The ideal frequency depends on how often you drive, where the vehicle is parked and its overall condition. Regular cleaning combined with periodic professional car detailing can help maintain the vehicle.",
  },
  {
    q: "What 3M car care services are available at HSR Layout?",
    a: "Services include 3M Paint Protection Film, 3M Graphene Coating, 3M Ceramic Coating, 3M Sun Control Film, 3M Rodent Repellent Treatment, 3M Car Detailing, 3M Car Interior Cleaning, 3M Anti-Corrosion Treatment, 3M Car Wraps and 3M Car Mats.",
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
