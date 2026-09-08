import Faq from "../components/Faq";
import ServicesHero from "./ServicesHero";
import ServicesIntro from "./ServicesIntro";
import ServicesList from "./ServicesList";
import ChooseByNeed from "./ChooseByNeed";
import FindRightCare from "./FindRightCare";
import ServicesCta from "./ServicesCta";

export const metadata = {
  title: "Professional 3M Car Care Services in HSR Layout",
  description:
    "Explore professional 3M car care services in HSR Layout including PPF, graphene coating, ceramic coating, detailing, sun control film, wraps and more.",
  alternates: {
    canonical: "https://3mcarcarestudiohsr.com/services",
  },
};

const servicesFaqs = [
  {
    q: "Which car protection is best for a new car?",
    a: "The right option depends on your protection goals. 3M Paint Protection Film focuses on physical paint protection, while coatings focus more on surface care, gloss and easier maintenance.",
  },
  {
    q: "What is the difference between PPF and ceramic coating?",
    a: "PPF provides a physical protective layer over painted surfaces and helps reduce the impact of road debris and minor scratches. Ceramic coating provides a protective surface layer with gloss and hydrophobic properties.",
  },
  {
    q: "How do I choose between graphene and ceramic coating?",
    a: "Both can enhance the appearance and protection of your vehicle's exterior. Our team can recommend an option based on your vehicle, usage, desired finish and maintenance preferences.",
  },
  {
    q: "Do you provide complete interior car cleaning?",
    a: "Yes. 3M Car Interior Cleaning focuses on cleaning and refreshing interior surfaces, helping restore a cleaner and more comfortable cabin.",
  },
  {
    q: "Which services help protect my car inside and outside?",
    a: "Professional 3M Car Care Services in HSR Layout include solutions for exterior protection, interior care, comfort and styling. Depending on your requirements, options can include PPF, coatings, detailing, interior cleaning, sun control film and car mats.",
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
