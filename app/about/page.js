import Faq from "../components/Faq";
import AboutHero from "./AboutHero";
import WhoWeAre from "./WhoWeAre";
import Stats from "./Stats";
import BrandsWeServe from "./BrandsWeServe";
import MissionVision from "./MissionVision";
import Philosophy from "./Philosophy";
import Standards from "./Standards";
import People from "./People";
import StudioExperience from "./StudioExperience";
import OurPromise from "./OurPromise";
import WhyChoose from "./WhyChoose";
import AboutCta from "./AboutCta";

export const metadata = {
  title: "About Us | 3M Car Care Studio Yelahanka Bangalore",
  description:
    "Discover the Best 3M Car Care Studio in Yelahanka for PPF, coatings, detailing, interior care, sun films, wraps and more.",
  alternates: {
    canonical: "https://3mcarcarestudiohsr.com/about",
  },
};

const aboutFaqs = [
  {
    q: "How do I know which car care service is right for my car?",
    a: "Our team considers your vehicle's condition, usage, requirements and budget before suggesting a suitable service.",
  },
  {
    q: "Should I choose 3M Paint Protection Film or 3M Ceramic Coating for a new car?",
    a: "3M Paint Protection Film provides physical protection against common surface damage, while 3M Ceramic Coating helps enhance gloss and surface protection. The right option depends on your requirements.",
  },
  {
    q: "What does 3M Car Detailing include?",
    a: "3M Car Detailing focuses on cleaning and improving the appearance of your vehicle. The exact treatment depends on the vehicle's condition and selected detailing service.",
  },
  {
    q: "Do you provide interior car care services?",
    a: "Yes. Our 3M Car Interior Cleaning service focuses on cleaning and maintaining the vehicle's interior for a cleaner and more comfortable cabin.",
  },
  {
    q: "Can I visit the Yelahanka studio before booking?",
    a: "Yes. You can visit our studio, discuss your vehicle's requirements and understand the available options before booking your service.",
  },
];

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <WhoWeAre />
      
      <BrandsWeServe />
      <MissionVision />
      {/* <Philosophy /> */}
      <Standards />
      {/* <People /> */}
      <StudioExperience />
      <Stats />
      <WhyChoose />
      <AboutCta />
      <Faq
        eyebrow="COMMON QUESTIONS"
        title="Frequently Asked Questions"
        items={aboutFaqs}
      />
    </>
  );
}
