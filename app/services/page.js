import Faq from "../components/Faq";
import ServicesHero from "./ServicesHero";
import ServicesIntro from "./ServicesIntro";
import ServicesList from "./ServicesList";
import ChooseByNeed from "./ChooseByNeed";
import FindRightCare from "./FindRightCare";
import ServicesCta from "./ServicesCta";

export const metadata = {
  title: "3M Car Care Services in Bangalore | Sarjapura & HSR Layout",
  description:
    "Explore 3M car care services for PPF, ceramic and graphene coating, detailing, sun films, anti-rust care, wraps and mats in Bangalore.",
  alternates: {
    canonical: "https://www.3mcarcarestudio.com/services",
  },
};

const servicesFaqs = [
  {
    q: "Which car protection is best for a new car?",
    a: "It depends on what you want to protect. 3M paint protection film focuses on physical paint protection, while coatings are suitable for customers looking for gloss and surface care.",
  },
  {
    q: "What is the difference between PPF and ceramic coating?",
    a: "Paint protection film provides a physical protective layer over painted surfaces, while 3M ceramic coating for cars focuses on enhancing gloss and adding surface protection.",
  },
  {
    q: "How do I choose between graphene and ceramic coating?",
    a: "Both are premium exterior treatments. Graphene coating for cars and ceramic coating have different characteristics, so the right option depends on your vehicle, usage and desired finish.",
  },
  {
    q: "Do you provide complete interior car cleaning?",
    a: "Yes. Our auto interior cleaning and 3M car care interior cleaning solutions focus on refreshing frequently used cabin surfaces and improving overall interior cleanliness.",
  },
  {
    q: "Which services help protect my car inside and outside?",
    a: "Our 3M Car Care Services include exterior protection, coatings, detailing, window solutions, underbody treatments, styling and interior protection options.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesIntro />
      <ServicesList />
      <ChooseByNeed />
      <FindRightCare />
      <Faq
        eyebrow="QUESTIONS BEFORE YOU BOOK?"
        title="Frequently Asked Questions"
        items={servicesFaqs}
      />
      <ServicesCta />
    </>
  );
}
